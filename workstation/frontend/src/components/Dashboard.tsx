import {
  Box,
  CheckCircle2,
  Clock3,
  FileScan,
  Gauge,
  Layers3,
  PlayCircle,
} from 'lucide-react';
import type { CaseRecord, ModelInfo, Role, ViewName } from '../types';
import { MetricCard } from './MetricCard';
import { StatusPill } from './StatusPill';

interface Props {
  model: ModelInfo | null;
  cases: CaseRecord[];
  onNavigate: (view: ViewName) => void;
  onOpenCase: (id: string) => void;
  role: Role;
}

export function Dashboard({ model, cases, onNavigate, onOpenCase, role }: Props) {
  const canUpload = role === 'radiologist' || role === 'admin';
  const completed = cases.filter((item) => item.status === 'completed').length;
  const active = cases.filter((item) => item.status === 'processing' || item.status === 'queued').length;

  return (
    <div className="page-stack">
      <section className="professional-dashboard-hero">
        <div>
          <p className="section-kicker">MRI segmentation workspace</p>
          <h2>Review multimodal MRI and 3D tumour segmentation.</h2>
          <p>Process aligned T1, T1CE, T2 and FLAIR volumes, inspect the prediction across three anatomical planes, and export the reviewed result.</p>
        </div>
        <div className="professional-dashboard-actions">
          {canUpload ? (
            <button className="button primary" onClick={() => onNavigate('new-analysis')}><PlayCircle size={18} /> New analysis</button>
          ) : (
            <button className="button primary" onClick={() => onNavigate(role === 'researcher_student' ? 'research' : 'history')}><FileScan size={18} /> Open cases</button>
          )}
          <button className="button secondary" onClick={() => onNavigate('history')}><FileScan size={18} /> Case repository</button>
        </div>
      </section>

      <section className="metric-grid">
        <MetricCard icon={Gauge} label="Test Dice" value={model ? model.test_metrics.dice.toFixed(4) : '—'} helper={model ? `${model.test_metrics.test_cases} held-out cases` : 'Loading model metadata'} />
        <MetricCard icon={Layers3} label="MRI sequences" value="4" helper="T1 · T1CE · T2 · FLAIR" />
        <MetricCard icon={CheckCircle2} label="Completed cases" value={String(completed)} helper={`${active} active`} />
        <MetricCard icon={Box} label="Inference patch" value={model ? model.training_patch_dhw.join('×') : '96×128×128'} helper="Depth × height × width" />
      </section>

      <section className="two-column-grid dashboard-lower-grid">
        <article className="panel">
          <div className="panel-header compact-panel-header"><div><p className="section-kicker">Workflow</p><h3>Processing stages</h3></div></div>
          <div className="pipeline-list">
            {[
              ['01', 'Validate input', 'Confirm four aligned sequences and consistent geometry.'],
              ['02', 'Prepare volume', 'Reconstruct, normalize, crop and pad the MRI data.'],
              ['03', 'Segment', 'Run overlapping 3D inference and restore the output mask.'],
              ['04', 'Review', 'Inspect orthogonal slices and the interactive 3D rendering.'],
              ['05', 'Export', 'Save the mask, measurements, report and audit record.'],
            ].map(([number, title, description]) => (
              <div className="pipeline-step" key={number}><span>{number}</span><div><strong>{title}</strong><p>{description}</p></div></div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-header compact-panel-header">
            <div><p className="section-kicker">Recent activity</p><h3>Latest cases</h3></div>
            <button className="text-button" onClick={() => onNavigate('history')}>View all</button>
          </div>
          {cases.length === 0 ? (
            <div className="empty-state compact"><Clock3 size={30} /><strong>No cases yet</strong><p>Cases available to this account will appear here.</p></div>
          ) : (
            <div className="case-list">
              {cases.slice(0, 6).map((item) => role === 'researcher_student' ? (
                <div className="case-row read-only" key={item.id}>
                  <div className="case-icon"><FileScan size={18} /></div>
                  <div className="case-main"><strong>{item.label}</strong><span>{item.id}</span></div>
                  <StatusPill status={item.status} />
                </div>
              ) : (
                <button className="case-row" key={item.id} onClick={() => onOpenCase(item.id)}>
                  <div className="case-icon"><FileScan size={18} /></div>
                  <div className="case-main"><strong>{item.label}</strong><span>{item.id} · {new Date(item.created_at).toLocaleString()}</span></div>
                  <StatusPill status={item.status} />
                </button>
              ))}
            </div>
          )}
        </article>
      </section>

      <section className="clinical-safety-note"><FileScan size={19} /><span>Predictions must be visually reviewed before they are used in any clinical decision.</span></section>
    </div>
  );
}
