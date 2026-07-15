import { Eye, EyeOff, Flame, Layers3, ScanLine } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import type { CaseResult, Modality } from '../types';

type Plane = 'axial' | 'coronal' | 'sagittal';
type Mode = 'overlay' | 'mri' | 'heatmap' | 'mask';

const PLANES: Array<{ id: Plane; label: string }> = [
  { id: 'axial', label: 'Axial' },
  { id: 'coronal', label: 'Coronal' },
  { id: 'sagittal', label: 'Sagittal' },
];

const MODALITIES: Array<{ id: Modality; label: string; description: string }> = [
  { id: 'T1', label: 'T1', description: 'Anatomical' },
  { id: 'T1CE', label: 'T1CE', description: 'Contrast enhanced' },
  { id: 'T2', label: 'T2', description: 'Fluid sensitive' },
  { id: 'FLAIR', label: 'FLAIR', description: 'Lesion sensitive' },
];

interface Props {
  caseId: string;
  result: CaseResult;
  modality: Modality;
  onModalityChange: (modality: Modality) => void;
}

export function SliceViewer({ caseId, result, modality, onModalityChange }: Props) {
  const [mode, setMode] = useState<Mode>('overlay');
  const [overlayOpacity, setOverlayOpacity] = useState(0.48);
  const [indices, setIndices] = useState<Record<Plane, number>>({
    axial: result.visualization.recommended_slice.axial,
    coronal: result.visualization.recommended_slice.coronal,
    sagittal: result.visualization.recommended_slice.sagittal,
  });

  useEffect(() => {
    setIndices({
      axial: result.visualization.recommended_slice.axial,
      coronal: result.visualization.recommended_slice.coronal,
      sagittal: result.visualization.recommended_slice.sagittal,
    });
  }, [result.visualization.recommended_slice]);

  const selectedModality = MODALITIES.find((item) => item.id === modality) ?? MODALITIES[3];

  return (
    <div className="clinical-slice-viewer">
      <div className="clinical-viewer-toolbar">
        <div className="modality-control">
          <label htmlFor="mri-modality">MRI sequence</label>
          <select id="mri-modality" value={modality} onChange={(event) => onModalityChange(event.target.value as Modality)}>
            {MODALITIES.map((item) => <option key={item.id} value={item.id}>{item.label} — {item.description}</option>)}
          </select>
        </div>

        <div className="display-modes" aria-label="Display mode">
          <button className={mode === 'overlay' ? 'active' : ''} onClick={() => setMode('overlay')}><Layers3 size={15} /> Overlay</button>
          <button className={mode === 'mri' ? 'active' : ''} onClick={() => setMode('mri')}><ScanLine size={15} /> MRI only</button>
          <button className={mode === 'heatmap' ? 'active' : ''} onClick={() => setMode('heatmap')}><Flame size={15} /> Probability</button>
          <button className={mode === 'mask' ? 'active' : ''} onClick={() => setMode('mask')}><Eye size={15} /> Mask</button>
        </div>

        <label className={mode === 'overlay' ? 'overlay-opacity' : 'overlay-opacity disabled'}>
          <span>{mode === 'overlay' ? <Eye size={14} /> : <EyeOff size={14} />} Overlay {Math.round(overlayOpacity * 100)}%</span>
          <input
            type="range"
            min="0.15"
            max="0.85"
            step="0.01"
            disabled={mode !== 'overlay'}
            value={overlayOpacity}
            onChange={(event) => setOverlayOpacity(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="viewer-context-line">
        <span>{selectedModality.label}</span>
        <p>{selectedModality.description} sequence · tumour prediction shown in red</p>
      </div>

      <div className="orthogonal-grid">
        {PLANES.map((plane) => (
          <OrthogonalPlane
            key={plane.id}
            caseId={caseId}
            plane={plane.id}
            label={plane.label}
            index={indices[plane.id]}
            count={result.visualization.slice_counts[plane.id]}
            mode={mode}
            modality={modality}
            overlayOpacity={overlayOpacity}
            onIndexChange={(index) => setIndices((current) => ({ ...current, [plane.id]: index }))}
          />
        ))}
      </div>
    </div>
  );
}

function OrthogonalPlane({
  caseId,
  plane,
  label,
  index,
  count,
  mode,
  modality,
  overlayOpacity,
  onIndexChange,
}: {
  caseId: string;
  plane: Plane;
  label: string;
  index: number;
  count: number;
  mode: Mode;
  modality: Modality;
  overlayOpacity: number;
  onIndexChange: (index: number) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const safeIndex = Math.min(index, Math.max(count - 1, 0));
  const imageUrl = useMemo(
    () => api.sliceUrl(caseId, plane, safeIndex, mode, modality, overlayOpacity),
    [caseId, modality, mode, overlayOpacity, plane, safeIndex],
  );

  useEffect(() => setLoaded(false), [imageUrl]);

  return (
    <article className="orthogonal-card">
      <header>
        <strong>{label}</strong>
        <span>Slice {safeIndex + 1} / {count}</span>
      </header>
      <div className={loaded ? 'orthogonal-image loaded' : 'orthogonal-image'}>
        {!loaded && <div className="image-skeleton">Loading {label.toLowerCase()} view…</div>}
        <img src={imageUrl} alt={`${label} ${modality} MRI slice ${safeIndex + 1}`} onLoad={() => setLoaded(true)} />
        <i className="crosshair horizontal" />
        <i className="crosshair vertical" />
      </div>
      <div className="orthogonal-slider">
        <input
          aria-label={`${label} slice`}
          type="range"
          min={0}
          max={Math.max(count - 1, 0)}
          value={safeIndex}
          onChange={(event) => onIndexChange(Number(event.target.value))}
        />
      </div>
    </article>
  );
}
