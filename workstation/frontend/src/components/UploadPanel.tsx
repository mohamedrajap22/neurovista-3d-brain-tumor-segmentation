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
  t1: { title: 'T1', description: 'Anatomical T1-weighted volume' },
  t1ce: { title: 'T1CE', description: 'Contrast-enhanced T1 volume' },
  t2: { title: 'T2', description: 'T2-weighted volume' },
  flair: { title: 'FLAIR', description: 'Fluid-attenuated volume' },
};

export function UploadPanel({ onCreated }: Props) {
  const [inputType, setInputType] = useState<InputType>('nifti');
  const [label, setLabel] = useState('Anonymous MRI case');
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
      form.append('case_label', label.trim() || 'Anonymous MRI case');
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
    ? 'One aligned 3D NIfTI file per modality.'
    : inputType === 'dicom'
      ? 'One ZIP archive containing one DICOM series per modality.'
      : 'One ZIP archive of naturally named PNG/JPG/TIFF slices per modality.';

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div>
          <p className="section-kicker"><ScanLine size={17} /> New MRI analysis</p>
          <h2>Upload an anonymised four-modality MRI case</h2>
          <p>The model expects the exact channel order T1, T1CE, T2 and FLAIR.</p>
        </div>
      </section>

      <section className="panel upload-panel">
        <div className="form-section">
          <div className="form-section-title">
            <span>1</span>
            <div><h3>Case details</h3><p>Use a technical case code, not a patient name.</p></div>
          </div>
          <div className="form-grid two">
            <label className="field">
              <span>Anonymous case label</span>
              <input value={label} onChange={(event) => setLabel(event.target.value)} maxLength={100} />
            </label>
            <label className="field">
              <span>Inference profile</span>
              <select value={profile} onChange={(event) => setProfile(event.target.value as typeof profile)}>
                <option value="standard">Standard · 50% overlap (model contract)</option>
                <option value="fast-preview">Fast preview · no overlap</option>
              </select>
            </label>
          </div>
          {profile === 'fast-preview' && (
            <div className="inline-warning">
              <AlertTriangle size={18} /> Fast preview reduces processing time but does not follow the locked 50% overlap used for final output.
            </div>
          )}
        </div>

        <div className="form-section">
          <div className="form-section-title">
            <span>2</span>
            <div><h3>Input format</h3><p>Select the source format used for all four modalities.</p></div>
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
            <span>3</span>
            <div><h3>Four registered modalities</h3><p>Shapes and medical geometry must match.</p></div>
          </div>
          <div className="modality-grid">
            {(Object.keys(modalityLabels) as Modality[]).map((name, index) => (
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
                  <span className="modality-number">0{index + 1}</span>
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
          <div className="form-section optional-section">
            <div className="form-section-title">
              <span>4</span>
              <div>
                <h3>Optional ground-truth mask</h3>
                <p>Upload an independent label only when you need per-case Dice, IoU, sensitivity and specificity.</p>
              </div>
            </div>
            <label className="ground-truth-upload">
              <input type="file" accept=".nii,.nii.gz" onChange={(event) => setGroundTruth(event.target.files?.[0] || null)} />
              <FileUp size={20} />
              <div><strong>{groundTruth?.name || 'Choose ground-truth NIfTI'}</strong><span>Non-zero labels will be treated as whole tumour.</span></div>
            </label>
          </div>
        )}

        <div className="privacy-note">
          <LockKeyhole size={20} />
          <div><strong>Local processing and auditability</strong><p>Files stay in this local installation. The system stores a random case ID, processing stages, model version and exported results.</p></div>
        </div>

        {error && <div className="error-banner"><AlertTriangle size={19} /> {error}</div>}

        <div className="upload-actions">
          <div className="requirements-summary">
            <span className={complete ? 'complete' : ''}>{complete ? '4/4 modalities selected' : `${Object.keys(files).filter((key) => files[key as Modality]).length}/4 modalities selected`}</span>
            <small>Large CPU cases can take several minutes.</small>
          </div>
          <button className="button primary large" disabled={!complete || submitting} onClick={submit}>
            {submitting ? <LoaderCircle className="spin" size={19} /> : <ScanLine size={19} />}
            {submitting ? 'Uploading case…' : 'Validate and run segmentation'}
          </button>
        </div>
      </section>
    </div>
  );
}
