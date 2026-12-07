import {
  Box,
  Expand,
  LoaderCircle,
  Pause,
  Play,
  RotateCcw,
  Scan,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { api } from '../api';
import type { Modality, VolumeMetadata } from '../types';
import { MeshViewer } from './MeshViewer';

type VolumeMode = 'overlay' | 'mri' | 'mip' | 'tumour' | 'surface';
type ClipPlane = 'none' | 'axial' | 'coronal' | 'sagittal';

interface VolumeTextures {
  metadata: VolumeMetadata;
  mri: Uint8Array;
  mask: Uint8Array;
}

interface CanvasProps {
  textures: VolumeTextures;
  mode: Exclude<VolumeMode, 'surface'>;
  windowCenter: number;
  windowWidth: number;
  tissueOpacity: number;
  tumourOpacity: number;
  clipPlane: ClipPlane;
  clipValue: number;
  autoRotate: boolean;
  resetToken: number;
}

const vertexShader = `
precision highp float;

uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 cameraPosition;

in vec3 position;
out vec3 vOrigin;
out vec3 vDirection;

void main() {
  vec4 localCamera = inverse(modelMatrix) * vec4(cameraPosition, 1.0);
  vOrigin = localCamera.xyz;
  vDirection = position - vOrigin;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
precision highp sampler3D;

in vec3 vOrigin;
in vec3 vDirection;
out vec4 outColor;

uniform sampler3D uMri;
uniform sampler3D uMask;
uniform float uWindowCenter;
uniform float uWindowWidth;
uniform float uTissueOpacity;
uniform float uTumourOpacity;
uniform float uStepSize;
uniform int uMode;
uniform vec3 uClip;

vec2 hitBox(vec3 origin, vec3 direction) {
  const vec3 boxMin = vec3(-0.5);
  const vec3 boxMax = vec3(0.5);
  vec3 inverseDirection = 1.0 / direction;
  vec3 tMin = (boxMin - origin) * inverseDirection;
  vec3 tMax = (boxMax - origin) * inverseDirection;
  vec3 t1 = min(tMin, tMax);
  vec3 t2 = max(tMin, tMax);
  float nearValue = max(max(t1.x, t1.y), t1.z);
  float farValue = min(min(t2.x, t2.y), t2.z);
  return vec2(nearValue, farValue);
}

float displayIntensity(float rawValue) {
  float halfWidth = max(uWindowWidth * 0.5, 0.01);
  float low = uWindowCenter - halfWidth;
  float high = uWindowCenter + halfWidth;
  return clamp((rawValue - low) / max(high - low, 0.01), 0.0, 1.0);
}

bool isVisible(vec3 p) {
  return p.x <= uClip.x && p.y <= uClip.y && p.z <= uClip.z;
}

void main() {
  vec3 rayDirection = normalize(vDirection);
  vec2 bounds = hitBox(vOrigin, rayDirection);
  if (bounds.x > bounds.y) discard;
  bounds.x = max(bounds.x, 0.0);

  float positionAlongRay = bounds.x;
  vec4 accumulated = vec4(0.0);
  float maximumIntensity = 0.0;
  float maximumTumour = 0.0;

  for (int stepIndex = 0; stepIndex < 384; stepIndex++) {
    if (positionAlongRay > bounds.y || accumulated.a > 0.985) break;

    vec3 localPosition = vOrigin + positionAlongRay * rayDirection;
    vec3 texturePosition = localPosition + vec3(0.5);

    if (isVisible(texturePosition)) {
      float rawMri = texture(uMri, texturePosition).r;
      float intensity = displayIntensity(rawMri);
      float tumour = texture(uMask, texturePosition).r;

      if (uMode == 2) {
        maximumIntensity = max(maximumIntensity, intensity);
        maximumTumour = max(maximumTumour, tumour);
      } else {
        float tissue = smoothstep(0.09, 0.93, intensity);
        float tissueAlpha = pow(tissue, 1.38) * uTissueOpacity * 0.042;
        vec3 neutralMRI = vec3(pow(intensity, 0.97));
        vec3 sampleColor = mix(neutralMRI * vec3(0.91, 0.95, 0.98), neutralMRI, 0.65);
        float sampleAlpha = tissueAlpha;

        if (uMode == 3) {
          sampleAlpha = 0.0;
          sampleColor = vec3(0.0);
        }

        if ((uMode == 0 || uMode == 3) && tumour > 0.5) {
          vec3 tumourColor = mix(vec3(intensity), vec3(0.89, 0.24, 0.28), 0.78);
          sampleColor = tumourColor;
          sampleAlpha = max(sampleAlpha, uTumourOpacity * 0.102);
        }

        sampleAlpha *= (1.0 - accumulated.a);
        accumulated.rgb += sampleColor * sampleAlpha;
        accumulated.a += sampleAlpha;
      }
    }

    positionAlongRay += uStepSize;
  }

  if (uMode == 2) {
    vec3 mipColor = vec3(pow(maximumIntensity, 0.82));
    if (maximumTumour > 0.5) mipColor = mix(mipColor, vec3(1.0, 0.12, 0.15), 0.72);
    float mipAlpha = smoothstep(0.025, 0.25, maximumIntensity);
    outColor = vec4(mipColor, mipAlpha);
    if (mipAlpha < 0.01) discard;
    return;
  }

  if (accumulated.a < 0.01) discard;
  outColor = accumulated;
}
`;

function createVolumeTexture(data: Uint8Array, width: number, height: number, depth: number, linear: boolean) {
  const ownedData = new Uint8Array(data.byteLength);
  ownedData.set(data);
  const texture = new THREE.Data3DTexture(ownedData as unknown as BufferSource, width, height, depth);
  texture.format = THREE.RedFormat;
  texture.type = THREE.UnsignedByteType;
  texture.minFilter = linear ? THREE.LinearFilter : THREE.NearestFilter;
  texture.magFilter = linear ? THREE.LinearFilter : THREE.NearestFilter;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

function VolumeCanvas({
  textures,
  mode,
  windowCenter,
  windowWidth,
  tissueOpacity,
  tumourOpacity,
  clipPlane,
  clipValue,
  autoRotate,
  resetToken,
}: CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.RawShaderMaterial | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.OrthographicCamera | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);

  const clip = useMemo(() => {
    const values = new THREE.Vector3(1, 1, 1);
    if (clipPlane === 'sagittal') values.x = clipValue;
    if (clipPlane === 'coronal') values.y = clipValue;
    if (clipPlane === 'axial') values.z = clipValue;
    return values;
  }, [clipPlane, clipValue]);

  useEffect(() => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uMode.value = mode === 'overlay' ? 0 : mode === 'mri' ? 1 : mode === 'mip' ? 2 : 3;
    material.uniforms.uWindowCenter.value = windowCenter;
    material.uniforms.uWindowWidth.value = windowWidth;
    material.uniforms.uTissueOpacity.value = tissueOpacity;
    material.uniforms.uTumourOpacity.value = tumourOpacity;
    material.uniforms.uClip.value.copy(clip);
  }, [clip, mode, tissueOpacity, tumourOpacity, windowCenter, windowWidth]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.set(1.45, 1.0, 1.7);
    camera.zoom = 1.45;
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.update();
  }, [resetToken]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    setRenderError(null);

    const [depth, height, width] = textures.metadata.shape_dhw;
    const expectedLength = width * height * depth;
    if (textures.mri.length !== expectedLength || textures.mask.length !== expectedLength) {
      setRenderError('The 3D texture size does not match its metadata.');
      return;
    }

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'low-power',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
    renderer.setClearColor(0x030a10, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const context = renderer.getContext();
    if (typeof WebGL2RenderingContext === 'undefined' || !(context instanceof WebGL2RenderingContext)) {
      renderer.dispose();
      renderer.domElement.remove();
      setRenderError('This browser does not support WebGL 2 volume rendering. Use the Surface tab instead.');
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1.5, 1.5, 1.5, -1.5, 0.01, 100);
    camera.position.set(1.45, 1.0, 1.7);
    camera.zoom = 1.45;
    camera.updateProjectionMatrix();
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.65;
    controls.minZoom = 0.6;
    controls.maxZoom = 4.0;
    controlsRef.current = controls;

    const mriTexture = createVolumeTexture(textures.mri, width, height, depth, true);
    const maskTexture = createVolumeTexture(textures.mask, width, height, depth, false);
    const largest = Math.max(width, height, depth);

    const material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader,
      fragmentShader,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMri: { value: mriTexture },
        uMask: { value: maskTexture },
        uWindowCenter: { value: windowCenter },
        uWindowWidth: { value: windowWidth },
        uTissueOpacity: { value: tissueOpacity },
        uTumourOpacity: { value: tumourOpacity },
        uStepSize: { value: 1.2 / Math.max(largest, 1) },
        uMode: { value: mode === 'overlay' ? 0 : mode === 'mri' ? 1 : mode === 'mip' ? 2 : 3 },
        uClip: { value: clip.clone() },
      },
    });
    materialRef.current = material;

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const volume = new THREE.Mesh(geometry, material);
    const spacing = textures.metadata.spacing_dhw_mm ?? [1, 1, 1];
    const physicalX = width * spacing[2];
    const physicalY = height * spacing[1];
    const physicalZ = depth * spacing[0];
    const physicalMax = Math.max(physicalX, physicalY, physicalZ, 1);
    volume.scale.set(physicalX / physicalMax, physicalY / physicalMax, physicalZ / physicalMax);
    scene.add(volume);

    const resize = () => {
      const widthPx = Math.max(container.clientWidth, 1);
      const heightPx = Math.max(container.clientHeight, 1);
      renderer.setSize(widthPx, heightPx, false);
      const aspect = widthPx / heightPx;
      const viewHeight = 0.62; // More focused anatomical field of view; scroll-wheel can still zoom out.
      camera.left = -viewHeight * aspect;
      camera.right = viewHeight * aspect;
      camera.top = viewHeight;
      camera.bottom = -viewHeight;
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let animationFrame = 0;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      controls.dispose();
      geometry.dispose();
      material.dispose();
      mriTexture.dispose();
      maskTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      materialRef.current = null;
      controlsRef.current = null;
      cameraRef.current = null;
    };
  }, [textures]);

  return (
    <div className="volume-canvas" ref={containerRef}>
      {renderError && <div className="viewer-error volume-error">{renderError}</div>}
    </div>
  );
}

export function VolumeViewer({ caseId, modality }: { caseId: string; modality: Modality }) {
  const [textures, setTextures] = useState<VolumeTextures | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<VolumeMode>('surface');
  const [fullscreen, setFullscreen] = useState(false);
  const [windowCenter, setWindowCenter] = useState(0.48);
  const [windowWidth, setWindowWidth] = useState(0.92);
  const [tissueOpacity, setTissueOpacity] = useState(0.72);
  const [tumourOpacity, setTumourOpacity] = useState(0.9);
  const [clipPlane, setClipPlane] = useState<ClipPlane>('none');
  const [clipValue, setClipValue] = useState(1);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  useEffect(() => {
    let active = true;
    setTextures(null);
    setError(null);

    api.volumeMetadata(caseId, modality)
      .then(async (metadata) => {
        const [mriBuffer, maskBuffer] = await Promise.all([
          api.volumeData(metadata.mri_url),
          api.volumeData(metadata.mask_url),
        ]);
        if (!active) return;
        setTextures({
          metadata,
          mri: new Uint8Array(mriBuffer),
          mask: new Uint8Array(maskBuffer),
        });
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError instanceof Error ? requestError.message : 'Could not load MRI volume data.');
      });

    return () => {
      active = false;
    };
  }, [caseId, modality]);

  const updateClipPlane = (value: ClipPlane) => {
    setClipPlane(value);
    setClipValue(value === 'none' ? 1 : 0.64);
  };

  return (
    <div className={fullscreen ? 'volume-shell mesh-fullscreen' : 'volume-shell'}>
      <div className="viewer-toolbar volume-toolbar">
        <div><Scan size={17} /><span>Patient-specific 3D anatomy</span></div>
        <div className="volume-toolbar-actions">
          <div className="mini-tabs volume-mode-tabs">
            <button className={mode === 'overlay' ? 'active' : ''} onClick={() => setMode('overlay')}>MRI + tumour</button>
            <button className={mode === 'mri' ? 'active' : ''} onClick={() => setMode('mri')}>MRI only</button>
            <button className={mode === 'mip' ? 'active' : ''} onClick={() => setMode('mip')}>MIP</button>
            <button className={mode === 'tumour' ? 'active' : ''} onClick={() => setMode('tumour')}>Tumour</button>
            <button className={mode === 'surface' ? 'active' : ''} onClick={() => setMode('surface')}><Box size={13} /> Anatomy surface</button>
          </div>
          <button className="icon-button" onClick={() => setAutoRotate((value) => !value)} title="Toggle auto rotation">
            {autoRotate ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <button className="icon-button" onClick={() => setResetToken((value) => value + 1)} title="Reset camera">
            <RotateCcw size={17} />
          </button>
          <button className="icon-button" onClick={() => setFullscreen((value) => !value)} title="Toggle fullscreen">
            <Expand size={18} />
          </button>
        </div>
      </div>

      {mode === 'surface' ? (
        <MeshViewer caseId={caseId} embedded />
      ) : (
        <>
          <div className="volume-stage">
            {!textures && !error && <div className="viewer-loading"><LoaderCircle className="spin" size={28} /> Preparing {modality} volume…</div>}
            {error && <div className="viewer-error">{error}</div>}
            {textures && (
              <VolumeCanvas
                textures={textures}
                mode={mode}
                windowCenter={windowCenter}
                windowWidth={windowWidth}
                tissueOpacity={tissueOpacity}
                tumourOpacity={tumourOpacity}
                clipPlane={clipPlane}
                clipValue={clipValue}
                autoRotate={autoRotate}
                resetToken={resetToken}
              />
            )}
            {textures && (
              <div className="volume-legend">
                <span><i className="legend-mri" /> {modality} MRI volume</span>
                {(mode === 'overlay' || mode === 'tumour' || mode === 'mip') && <span><i className="legend-tumour" /> Predicted tumour overlay</span>}
                <small>{textures.metadata.shape_dhw.join(' × ')} voxels · derived from uploaded MRI</small>
              </div>
            )}
          </div>

          <div className="volume-controls">
            <div className="volume-control-heading"><SlidersHorizontal size={15} /><span>Display controls</span></div>
            <label>
              <span>Window level <strong>{Math.round(windowCenter * 100)}</strong></span>
              <input type="range" min="0.1" max="0.9" step="0.01" value={windowCenter} onChange={(event) => setWindowCenter(Number(event.target.value))} />
            </label>
            <label>
              <span>Window width <strong>{Math.round(windowWidth * 100)}</strong></span>
              <input type="range" min="0.2" max="1.4" step="0.01" value={windowWidth} onChange={(event) => setWindowWidth(Number(event.target.value))} />
            </label>
            <label>
              <span>MRI opacity <strong>{Math.round(tissueOpacity * 100)}%</strong></span>
              <input type="range" min="0.15" max="1.25" step="0.01" value={tissueOpacity} onChange={(event) => setTissueOpacity(Number(event.target.value))} />
            </label>
            <label>
              <span>Tumour opacity <strong>{Math.round(tumourOpacity * 100)}%</strong></span>
              <input type="range" min="0.15" max="1" step="0.01" value={tumourOpacity} onChange={(event) => setTumourOpacity(Number(event.target.value))} />
            </label>
            <label className="clip-control">
              <span>Clipping plane</span>
              <select value={clipPlane} onChange={(event) => updateClipPlane(event.target.value as ClipPlane)}>
                <option value="none">None</option>
                <option value="axial">Axial</option>
                <option value="coronal">Coronal</option>
                <option value="sagittal">Sagittal</option>
              </select>
            </label>
            <label className={clipPlane === 'none' ? 'clip-position disabled' : 'clip-position'}>
              <span>Cut position <strong>{Math.round(clipValue * 100)}%</strong></span>
              <input disabled={clipPlane === 'none'} type="range" min="0.05" max="1" step="0.01" value={clipValue} onChange={(event) => setClipValue(Number(event.target.value))} />
            </label>
          </div>
        </>
      )}
    </div>
  );
}
