import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Download,
  FileJson,
  FileText,
  HardDriveDownload,
  LoaderCircle,
  Ruler,
  ScanLine,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api';
import type { CaseRecord, Modality } from '../types';
import { VolumeViewer } from './VolumeViewer';
import { MetricCard } from './MetricCard';
import { SliceViewer } from './SliceViewer';
import { StatusPill } from './StatusPill';

interface Props {
  record: CaseRecord;
  onBack: () => void;
  onUpdated: (record: CaseRecord) => void;
  canReview: boolean;
}

const stages = [
  ['upload_complete', 'Uploaded'],
  ['validating', 'Validated'],
  ['reconstructing', 'Reconstructed'],
  ['preprocessing', 'Preprocessed'],
  ['segmenting', 'Segmented'],
  ['visualizing', 'Visualised'],
  ['completed', 'Completed'],
] as const;

function formatVolume(value: number | null): string {
  if (value === null) return 'Unavailable';
  if (value < 0.001) return '<0.001 mL';
  return `${value.toFixed(3)} mL`;
}

export function CaseResult({ record, onBack, onUpdated, canReview }: Props) {
  const [reviewStatus, setReviewStatus] = useState(record.review_status || 'pending');
  const [reviewNote, setReviewNote] = useState(record.review_note || '');
  const [savingReview, setSavingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [modality, setModality] = useState<Modality>('FLAIR');

  useEffect(() => {
    setReviewStatus(record.review_status || 'pending');
    setReviewNote(record.review_note || '');
  }, [record]);

  const saveReview = async () => {
    setSavingReview(true);
    setReviewError(null);
    try {
      const updated = await api.reviewCase(record.id, {
        status: reviewStatus,
        note: reviewNote.trim(),
      });
      onUpdated(updated);
    } catch (error) {
      setReviewError(error instanceof Error ? error.message : 'Could not save the review.');
    } finally {
      setSavingReview(false);
    }
  };

  return (
    <div className="page-stack case-workspace">
      <section className="case-titlebar professional-titlebar">
        <button className="button ghost" onClick={onBack}><ArrowLeft size={17} /> Cases</button>
        <div className="case-title-copy">
          <p className="section-kicker">MRI STUDY</p>
          <h2>{record.label}</h2>
          <span>{new Date(record.created_at).toLocaleString()}</span>
        </div>
        <StatusPill status={record.status} />
      </section>

      {(record.status === 'queued' || record.status === 'processing') && <ProcessingState record={record} />}

      {record.status === 'failed' && (
        <section className="panel failed-panel">
          <div className="failed-icon"><AlertTriangle size={34} /></div>
          <h3>Processing could not be completed</h3>
          <p>{record.error || 'An unknown processing error occurred.'}</p>
          <div className="inline-warning">Confirm that T1, T1CE, T2 and FLAIR are aligned and belong to the same MRI examination.</div>
        </section>
      )}

      {record.status === 'completed' && record.result && (
        <>
          <section className="case-summary-strip">
            <MetricCard
              icon={Ruler}
              label="Predicted tumour volume"
              value={formatVolume(record.result.segmentation.predicted_tumour_volume_ml)}
              helper={record.result.input.physical_volume_available ? 'From the predicted mask' : 'Scan spacing unavailable'}
            />
            <MetricCard
              icon={Clock3}
              label="Processing time"
              value={`${record.result.processing.inference_seconds.toFixed(1)} s`}
              helper="On this computer"
            />
          </section>

          <details className="refined-details refined-case-details">
            <summary>Technical details</summary>
            <div className="refined-technical-grid">
              <span>Predicted voxels <strong>{record.result.segmentation.predicted_tumour_voxels.toLocaleString()}</strong></span>
              <span>Mask threshold <strong>{record.result.segmentation.threshold.toFixed(2)}</strong></span>
              <span>Inference patches <strong>{record.result.processing.patch_count}</strong></span>
              <span>Case ID <strong>{record.id}</strong></span>
            </div>
          </details>

          <section className="panel imaging-workspace-panel">
            <div className="panel-header compact-panel-header">
              <div>
                <h3>MRI slices</h3>
              </div>
            </div>
            <SliceViewer caseId={record.id} result={record.result} modality={modality} onModalityChange={setModality} />
          </section>

          <section className="panel volume-workspace-panel">
            <div className="panel-header compact-panel-header">
              <div>
                <h3>3D brain view</h3>
              </div>
            </div>
            <VolumeViewer caseId={record.id} modality={modality} />
          </section>

          <section className="two-column-grid clinical-details-grid">
            <article className="panel">
              <div className="panel-header compact-panel-header">
                <div><h3>Accuracy</h3></div>
              </div>
              {record.result.metrics.case ? (
                <div className="metric-table">
                  {Object.entries(record.result.metrics.case).map(([name, value]) => (
                    <div key={name}><span>{name.replaceAll('_', ' ')}</span><strong>{value.toFixed(4)}</strong></div>
                  ))}
                  <p className="table-note"><CheckCircle2 size={16} /> Compared with your reference mask.</p>
                </div>
              ) : (
                <p className="refined-help-text">Accuracy for this case is not available without a reference mask. Model test results are under “About the model.”</p>
              )}
            </article>

            <article className="panel">
              <div className="panel-header compact-panel-header">
                <div><h3>Download results</h3></div>
              </div>
              <div className="artifact-list compact-artifacts">
                {record.result.artifacts.map((artifact) => {
                  const Icon = artifact.id === 'report_pdf' ? FileText : artifact.id === 'report_json' || artifact.id === 'mesh' ? FileJson : artifact.id === 'package' ? HardDriveDownload : Download;
                  return (
                    <a key={artifact.id} className="artifact-row" href={api.artifactUrl(record.id, artifact.id)} download>
                      <span><Icon size={18} /></span>
                      <div><strong>{artifact.label}</strong><small>{artifact.filename}</small></div>
                      <Download size={17} />
                    </a>
                  );
                })}
              </div>
            </article>
          </section>

          <section className="panel review-panel simplified-review-panel">
            <div className="panel-header compact-panel-header">
              <div><h3>Review notes</h3></div>
              <StatusPill status={record.review_status} />
            </div>
            {canReview ? (
              <>
                <div className="form-grid review-grid">
                  <label className="field">
                    <span>Status</span>
                    <select value={reviewStatus} onChange={(event) => setReviewStatus(event.target.value)}>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="manual_review">Manual review required</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </label>
                  <label className="field review-note-field">
                    <span>Note</span>
                    <textarea value={reviewNote} onChange={(event) => setReviewNote(event.target.value)} rows={3} placeholder="Add observations or follow-up notes." />
                  </label>
                </div>
                {reviewError && <div className="error-banner"><AlertTriangle size={18} /> {reviewError}</div>}
                <div className="review-actions">
                  <p>Notes are saved with this case.</p>
                  <button className="button primary" disabled={savingReview} onClick={saveReview}>
                    {savingReview ? <LoaderCircle className="spin" size={18} /> : <UserCheck size={18} />}
                    Save review
                  </button>
                </div>
              </>
            ) : (
              <div className="role-readonly-note"><ShieldAlert size={19} /><div><strong>Read-only access</strong><p>This account can inspect results but cannot change the review status.</p></div></div>
            )}
          </section>

          <section className="clinical-safety-note">
            <ShieldAlert size={19} />
            <span>These images show a model prediction, not a diagnosis.</span>
          </section>
        </>
      )}
    </div>
  );
}

function ProcessingState({ record }: { record: CaseRecord }) {
  const currentIndex = Math.max(0, stages.findIndex(([key]) => key === record.stage));
  return (
    <section className="panel processing-panel">
      <div className="processing-head">
        <div className="processing-orb"><LoaderCircle className="spin" size={34} /></div>
        <div>
          <p className="section-kicker">Processing case</p>
          <h3>{record.stage.replaceAll('_', ' ')}</h3>
          <p>The result will appear here when it’s ready.</p>
        </div>
        <strong>{record.progress}%</strong>
      </div>
      <div className="progress-track"><span style={{ width: `${record.progress}%` }} /></div>
      <div className="stage-track">
        {stages.map(([key, label], index) => (
          <div className={index <= currentIndex ? 'stage-node active' : 'stage-node'} key={key}>
            <span>{index < currentIndex ? <CheckCircle2 size={16} /> : index + 1}</span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      {record.events && record.events.length > 0 && <div className="latest-event"><ScanLine size={17} /> {record.events[0].message}</div>}
    </section>
  );
}
