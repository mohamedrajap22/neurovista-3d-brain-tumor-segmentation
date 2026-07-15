import { Activity, BarChart3, CheckCircle2, FileScan, Gauge, Microscope } from 'lucide-react';
import type { CaseRecord, ModelInfo } from '../types';
import { MetricCard } from './MetricCard';

interface Props {
  cases: CaseRecord[];
  model: ModelInfo | null;
}

export function ResearchMetrics({ cases, model }: Props) {
  const completed = cases.filter((item) => item.status === 'completed');
  const evaluated = completed.filter((item) => item.result?.metrics.case);
  const volumes = completed
    .map((item) => item.result?.segmentation.predicted_tumour_volume_ml)
    .filter((value): value is number => typeof value === 'number');
  const averageVolume = volumes.length ? volumes.reduce((sum, value) => sum + value, 0) / volumes.length : null;
  const meanDice = evaluated.length
    ? evaluated.reduce((sum, item) => sum + Number(item.result?.metrics.case?.dice ?? 0), 0) / evaluated.length
    : null;

  return (
    <div className="page-stack">
      <section className="page-heading">
        <p className="section-kicker"><Microscope size={17} /> Researcher / student workspace</p>
        <h2>Anonymised segmentation metrics</h2>
        <p>Review aggregate model and case-level measurements without upload, deletion or user-administration privileges.</p>
      </section>

      <section className="metric-grid">
        <MetricCard icon={Gauge} label="Published test Dice" value={model ? model.test_metrics.dice.toFixed(4) : '—'} helper="Held-out BraTS 2021 test split" />
        <MetricCard icon={FileScan} label="Completed visible cases" value={String(completed.length)} helper={`${evaluated.length} include uploaded ground truth`} />
        <MetricCard icon={Activity} label="Mean case Dice" value={meanDice === null ? 'Not available' : meanDice.toFixed(4)} helper="Calculated only where ground truth exists" />
        <MetricCard icon={BarChart3} label="Mean tumour volume" value={averageVolume === null ? 'Not available' : `${averageVolume.toFixed(2)} mL`} helper={`${volumes.length} cases with physical spacing`} />
      </section>

      <section className="panel">
        <div className="panel-header"><div><p className="section-kicker"><CheckCircle2 size={16} /> Model evaluation</p><h3>Held-out benchmark</h3></div></div>
        {model && <div className="research-metric-table">
          {[['Dice', model.test_metrics.dice], ['IoU', model.test_metrics.iou], ['Sensitivity', model.test_metrics.sensitivity], ['Specificity', model.test_metrics.specificity]].map(([label, value]) => (
            <div key={String(label)}><span>{label}</span><strong>{Number(value).toFixed(4)}</strong><div><i style={{ width: `${Math.min(100, Number(value) * 100)}%` }} /></div></div>
          ))}
        </div>}
      </section>

      <section className="panel">
        <div className="panel-header"><div><p className="section-kicker">Visible research cases</p><h3>Case measurements</h3></div></div>
        {completed.length === 0 ? <div className="empty-state compact"><FileScan size={30} /><strong>No completed cases</strong><p>Completed anonymised cases will appear here.</p></div> : (
          <div className="table-wrap"><table className="data-table research-table"><thead><tr><th>Case</th><th>Tumour voxels</th><th>Volume</th><th>Case Dice</th><th>Review</th></tr></thead><tbody>
            {completed.map((item) => <tr key={item.id}><td><strong>{item.label}</strong><small>{item.id}</small></td><td>{item.result?.segmentation.predicted_tumour_voxels.toLocaleString() ?? '—'}</td><td>{item.result?.segmentation.predicted_tumour_volume_ml == null ? 'Spacing unavailable' : `${item.result.segmentation.predicted_tumour_volume_ml.toFixed(3)} mL`}</td><td>{item.result?.metrics.case?.dice == null ? 'No ground truth' : Number(item.result.metrics.case.dice).toFixed(4)}</td><td>{item.review_status.replaceAll('_', ' ')}</td></tr>)}
          </tbody></table></div>
        )}
      </section>
    </div>
  );
}
