import {
  AlertTriangle,
  CheckCircle2,
  FileArchive,
  FileUp,
  Info,
  Layers3,
  LoaderCircle,
  LockKeyhole,
  ScanLine,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { api } from '../api';
import type { CaseRecord } from '../types';

interface Props {
  onCreated: (record: CaseRecord) => void;
}

type InputType = 'nifti' | 'image-stack' | 'dicom';
type Modality = 't1' | 't1ce' | 't2' | 'flair';

const modalityLabels: Record<Modality, { title: string; description: string }> = {
  t1: { title: 'T1', description: 'T1 scan' },
  t1ce: { title: 'T1CE', description: 'Contrast-enhanced scan' },
  t2: { title: 'T2', description: 'T2 scan' },
  flair: { title: 'FLAIR', description: 'FLAIR scan' },
};

export function UploadPanel({ onCreated }: Props) {
  const [inputType, setInputType] = useState<InputType>('nifti');
  const [label, setLabel] = useState('MRI case');
  const [profile, setProfile] = useState<'standard' | 'fast-preview'>('standard');
  const [files, setFiles] = useState<Partial<Record<Modality, File>>>({});
  const [groundTruth, setGroundTruth] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const complete = useMemo(
    () => (Object.keys(modalityLabels) as Modality[]).every((name) => Boolean(files[name])),
    [files],
  );

  const changeInputType = (value: InputType) => {
    setInputType(value);
    setFiles({});
    setGroundTruth(null);
    setError(null);
  };

  const submit = async () => {
    if (!complete) {
      setError('Select all four MRI modalities before starting the analysis.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('case_label', label.trim() || 'MRI case');
      form.append('input_type', inputType);
      form.append('inference_profile', profile);
      (Object.keys(modalityLabels) as Modality[]).forEach((name) => form.append(name, files[name]!));
      if (groundTruth) form.append('ground_truth', groundTruth);
      const record = await api.createCase(form);
      onCreated(record);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Upload failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const accepted = inputType === 'nifti' ? '.nii,.nii.gz' : '.zip';
  const uploadHint = inputType === 'nifti'
    ? 'Choose one NIfTI file for each scan.'
    : inputType === 'dicom'
      ? 'Choose one DICOM ZIP for each scan.'
      : 'Choose one ZIP of image slices for each scan.';

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <h2>Start a new MRI analysis</h2>
          <p>Add the four scans below. We’ll check them before analysis.</p>
        </div>
      </section>

      <section className="panel upload-panel">
        <div className="form-section">
          <div className="form-section-title">
            <div><h3>Study details</h3><p>Use a case ID, not a patient name.</p></div>
          </div>
          <div className="form-grid two">
            <label className="field">
              <span>Case name</span>
              <input value={label} onChange={(event) => setLabel(event.target.value)} maxLength={100} />
            </label>
            <label className="field">
              <span>Processing mode</span>
              <select value={profile} onChange={(event) => setProfile(event.target.value as typeof profile)}>
                <option value="standard">Standard (recommended)</option>
                <option value="fast-preview">Quick preview</option>
              </select>
            </label>
          </div>
          {profile === 'fast-preview' && (
            <div className="inline-warning">
              <AlertTriangle size={18} /> Quick preview is faster but may reduce segmentation quality.
            </div>
          )}
        </div>

        <div className="form-section">
          <div className="form-section-title">
            <div><h3>File format</h3></div>
          </div>
          <div className="segmented-control format-control">
            <button className={inputType === 'nifti' ? 'active' : ''} onClick={() => changeInputType('nifti')}>
              <Layers3 size={18} /> NIfTI volumes
            </button>
            <button className={inputType === 'image-stack' ? 'active' : ''} onClick={() => changeInputType('image-stack')}>
              <FileArchive size={18} /> 2D slice ZIPs
            </button>
            <button className={inputType === 'dicom' ? 'active' : ''} onClick={() => changeInputType('dicom')}>
              <ScanLine size={18} /> DICOM ZIPs
            </button>
          </div>
          <div className="info-strip"><Info size={17} /> {uploadHint}</div>
        </div>

        <div className="form-section">
          <div className="form-section-title">
            <div><h3>Upload four scans</h3></div>
          </div>
          <div className="modality-grid">
            {(Object.keys(modalityLabels) as Modality[]).map((name) => (
              <label className={`file-card ${files[name] ? 'has-file' : ''}`} key={name}>
                <input
                  type="file"
                  accept={accepted}
                  onChange={(event) => {
                    const selected = event.target.files?.[0];
                    setFiles((current) => ({ ...current, [name]: selected }));
                  }}
                />
                <div className="file-card-head">

                  {files[name] ? <CheckCircle2 size={20} /> : <FileUp size={20} />}
                </div>
                <strong>{modalityLabels[name].title}</strong>
                <p>{modalityLabels[name].description}</p>
                <span className="file-name">{files[name]?.name || `Choose ${inputType === 'nifti' ? 'NIfTI' : 'ZIP'} file`}</span>
              </label>
            ))}
          </div>
        </div>

        {inputType === 'nifti' && (
          <details className="form-section optional-section refined-details">
            <summary>Add a reference mask (optional)</summary>
            <p>Only needed to measure prediction accuracy for this case.</p>
            <label className="ground-truth-upload">
              <input type="file" accept=".nii,.nii.gz" onChange={(event) => setGroundTruth(event.target.files?.[0] || null)} />
              <FileUp size={20} />
              <div><strong>{groundTruth?.name || 'Choose reference NIfTI'}</strong></div>
            </label>
          </details>
        )}

        <div className="privacy-note">
          <LockKeyhole size={20} />
          <div><strong>Your scans stay on this computer.</strong><p>Use de-identified data only.</p></div>
        </div>

        {error && <div className="error-banner"><AlertTriangle size={19} /> {error}</div>}

        <div className="upload-actions">
          <div className="requirements-summary">
            <span className={complete ? 'complete' : ''}>{complete ? '4/4 modalities selected' : `${Object.keys(files).filter((key) => files[key as Modality]).length}/4 modalities selected`}</span>
            <small>Analysis may take a few minutes on CPU.</small>
          </div>
          <button className="button primary large" disabled={!complete || submitting} onClick={submit}>
            {submitting ? <LoaderCircle className="spin" size={19} /> : <ScanLine size={19} />}
            {submitting ? 'Uploading scans…' : 'Start analysis'}
          </button>
        </div>
      </section>
    </div>
  );
}
