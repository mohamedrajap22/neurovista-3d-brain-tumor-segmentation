import { AlertCircle, Eye, EyeOff, Flame, Layers3, Maximize2, ScanLine, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import type { CaseResult, Modality } from '../types';

type Plane = 'axial' | 'coronal' | 'sagittal';
type Mode = 'overlay' | 'mri' | 'heatmap' | 'mask';
const PLANES: Array<{ id: Plane; label: string }> = [
  { id: 'axial', label: 'Axial' }, { id: 'coronal', label: 'Coronal' }, { id: 'sagittal', label: 'Sagittal' },
];
const MODALITIES: Array<{ id: Modality; label: string; description: string }> = [
  { id: 'T1', label: 'T1', description: 'Anatomical' },
  { id: 'T1CE', label: 'T1CE', description: 'Contrast-enhanced' },
  { id: 'T2', label: 'T2', description: 'Fluid-sensitive' },
  { id: 'FLAIR', label: 'FLAIR', description: 'Lesion-sensitive' },
];

interface Props {
  caseId: string;
  result: CaseResult;
  modality: Modality;
  onModalityChange: (modality: Modality) => void;
}

export function SliceViewer({ caseId, result, modality, onModalityChange }: Props) {
  const [mode, setMode] = useState<Mode>('overlay');
  const [overlayOpacity, setOverlayOpacity] = useState(0.55);
  const [expanded, setExpanded] = useState<Plane | null>(null);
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

  useEffect(() => {
    if (!expanded) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setExpanded(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [expanded]);

  const selectedModality = MODALITIES.find((item) => item.id === modality) ?? MODALITIES[3];
  const expandedConfig = PLANES.find((plane) => plane.id === expanded);
  const expandedIndex = expanded ? Math.min(indices[expanded], Math.max(result.visualization.slice_counts[expanded] - 1, 0)) : 0;
  const expandedUrl = expanded ? api.sliceUrl(caseId, expanded, expandedIndex, mode, modality, overlayOpacity) : '';

  return <div className="studio-slice-viewer clinical-slice-viewer">
    <div className="studio-viewer-toolbar clinical-viewer-toolbar">
      <label className="modality-control"><span>MRI SEQUENCE</span><select aria-label="MRI sequence" value={modality} onChange={(event) => onModalityChange(event.target.value as Modality)}>
        {MODALITIES.map((item) => <option key={item.id} value={item.id}>{item.label} · {item.description}</option>)}
      </select></label>
      <div className="display-modes" aria-label="Display mode">
        <button className={mode === 'overlay' ? 'active' : ''} aria-pressed={mode === 'overlay'} onClick={() => setMode('overlay')}><Layers3 size={15} /> Overlay</button>
        <button className={mode === 'mri' ? 'active' : ''} aria-pressed={mode === 'mri'} onClick={() => setMode('mri')}><ScanLine size={15} /> MRI</button>
        <button className={mode === 'heatmap' ? 'active' : ''} aria-pressed={mode === 'heatmap'} onClick={() => setMode('heatmap')}><Flame size={15} /> Probability</button>
        <button className={mode === 'mask' ? 'active' : ''} aria-pressed={mode === 'mask'} onClick={() => setMode('mask')}><Eye size={15} /> Mask</button>
      </div>
      <label className={`overlay-opacity ${mode !== 'overlay' ? 'disabled' : ''}`}><span>{mode === 'overlay' ? <Eye size={14} /> : <EyeOff size={14} />} Overlay {Math.round(overlayOpacity * 100)}%</span>
        <input type="range" min="0.15" max="0.85" step="0.01" disabled={mode !== 'overlay'} value={overlayOpacity} onChange={(event) => setOverlayOpacity(Number(event.target.value))} /></label>
    </div>
    <div className="studio-viewer-hint"><span className="studio-modality-tag">{selectedModality.label}</span><span>Images are fitted to show the full MRI slice · select <strong>Expand</strong> for a larger view</span></div>
    <div className="orthogonal-grid studio-mpr-grid">
      {PLANES.map((plane) => <OrthogonalPlane key={plane.id} caseId={caseId} plane={plane.id} label={plane.label}
        index={indices[plane.id]} count={result.visualization.slice_counts[plane.id]} mode={mode} modality={modality}
        overlayOpacity={overlayOpacity} onExpand={() => setExpanded(plane.id)}
        onIndexChange={(index) => setIndices((current) => ({ ...current, [plane.id]: index }))} />)}
    </div>
    {expanded && expandedConfig && <div className="studio-image-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setExpanded(null); }}>
      <div className="studio-image-dialog" role="dialog" aria-modal="true" aria-label={`${expandedConfig.label} MRI enlarged`}>
        <div className="studio-image-dialog-header"><div><strong>{expandedConfig.label} · {selectedModality.label}</strong><span>Slice {expandedIndex + 1} / {result.visualization.slice_counts[expanded]}</span></div>
          <button onClick={() => setExpanded(null)} aria-label="Close enlarged image"><X size={19} /></button></div>
        <div className="studio-image-dialog-stage"><img src={expandedUrl} alt={`Full ${expandedConfig.label} MRI slice`} /></div>
        <div className="studio-image-dialog-footer"><label>Slice navigation<input type="range" min="0" max={Math.max(result.visualization.slice_counts[expanded] - 1, 0)} value={expandedIndex}
          onChange={(event) => setIndices((current) => ({ ...current, [expanded]: Number(event.target.value) }))} /></label><span>Entire image · Fit to view</span></div>
      </div>
    </div>}
  </div>;
}

function OrthogonalPlane({ caseId, plane, label, index, count, mode, modality, overlayOpacity, onIndexChange, onExpand }: {
  caseId: string; plane: Plane; label: string; index: number; count: number;
  mode: Mode; modality: Modality; overlayOpacity: number;
  onIndexChange: (index: number) => void; onExpand: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const safeIndex = Math.max(0, Math.min(index, Math.max(count - 1, 0)));
  const url = useMemo(() => api.sliceUrl(caseId, plane, safeIndex, mode, modality, overlayOpacity), [caseId, plane, safeIndex, mode, modality, overlayOpacity]);
  // Keep the previous image visible while fetching a new slice. Changing
  // the slider or overlay opacity never leaves the panel briefly empty.
  const [visibleUrl, setVisibleUrl] = useState(url);
  useEffect(() => {
    let cancelled = false;
    const next = new Image();
    next.onload = () => {
      if (!cancelled) { setVisibleUrl(next.src); setLoaded(true); setFailed(false); }
    };
    next.onerror = () => { if (!cancelled) setFailed(true); };
    next.src = retry ? `${url}&retry=${retry}` : url;
    return () => { cancelled = true; };
  }, [url, retry]);

  return <article className="orthogonal-card studio-mpr-card">
    <header><div><strong>{label}</strong><span>{modality}</span></div><div><span>{safeIndex + 1} / {count}</span><button title={`Expand ${label}`} aria-label={`Expand ${label} slice`} onClick={onExpand}><Maximize2 size={17} /> <span>Expand</span></button></div></header>
    <div className={`orthogonal-image studio-mpr-stage ${loaded ? 'loaded' : ''}`}>
      {!loaded && !failed && <div className="image-skeleton">Loading MRI slice…</div>}
      {failed && <div className="studio-mpr-error"><AlertCircle size={21} /><span>Image could not be loaded.</span><button type="button" onClick={() => { setFailed(false); setRetry((current) => current + 1); }}>Try another slice</button></div>}
      <img src={visibleUrl} alt={`${label} ${modality} MRI slice ${safeIndex + 1}`} decoding="async" />
    </div>
    <div className="orthogonal-slider"><input aria-label={`${label} slice`} type="range" min={0} max={Math.max(count - 1, 0)} value={safeIndex}
      onChange={(event) => onIndexChange(Number(event.target.value))} /></div>
  </article>;
}
