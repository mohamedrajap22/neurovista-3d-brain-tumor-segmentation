import {
  Expand, Eye, EyeOff, LoaderCircle, Rotate3D, RotateCcw,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { api } from '../api';
import type { MeshPart, MeshPayload } from '../types';

function geometryFromPart(part: MeshPart): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(part.vertices.flat()), 3));
  geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(part.faces.flat()), 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/** All geometry is derived from the actual uploaded scan and predicted mask. */
export function MeshViewer({ caseId, embedded = false }: { caseId: string; embedded?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ controls: OrbitControls; camera: THREE.PerspectiveCamera; size: number } | null>(null);
  const brainMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const tumourMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [mesh, setMesh] = useState<MeshPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [brainVisible, setBrainVisible] = useState(true);
  const [tumourVisible, setTumourVisible] = useState(true);
  const [brainOpacity, setBrainOpacity] = useState(0.42);
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  useEffect(() => {
    let active = true;
    setMesh(null);
    setError(null);
    api.mesh(caseId)
      .then((payload) => { if (active) setMesh(payload); })
      .catch((requestError) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load the patient-specific 3D surfaces.');
      });
    return () => { active = false; };
  }, [caseId]);

  useEffect(() => {
    const brain = brainMaterialRef.current;
    if (brain) {
      brain.opacity = brainVisible ? brainOpacity : 0;
      brain.visible = brainVisible;
      brain.needsUpdate = true;
    }
    const tumour = tumourMaterialRef.current;
    if (tumour) tumour.visible = tumourVisible;
  }, [brainVisible, tumourVisible, brainOpacity]);

  useEffect(() => {
    if (sceneRef.current) sceneRef.current.controls.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (!sceneRef.current) return;
    const { controls, camera, size } = sceneRef.current;
    camera.position.set(size * 1.18, size * 0.68, size * 1.3);
    camera.lookAt(0, 0, 0);
    controls.target.set(0, 0, 0);
    controls.update();
  }, [resetToken]);

  useEffect(() => {
    if (!mesh || !containerRef.current) return;
    const container = containerRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030a10');

    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 10000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.10;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.55;
    controls.minDistance = 12;

    // Neutral examination lighting: anatomical MRI geometry, not an illustrated demo brain.
    scene.add(new THREE.HemisphereLight(0xe0ebf0, 0x22313a, 2.1));
    const keyLight = new THREE.DirectionalLight(0xf0f5f8, 2.35);
    keyLight.position.set(1.8, 2.3, 3.0);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x9aafbf, 0.95);
    fillLight.position.set(-2.0, -0.2, 1.2);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xaed4dd, 0.9);
    rimLight.position.set(-1, 1, -2);
    scene.add(rimLight);

    const group = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    if (mesh.brain) {
      const geometry = geometryFromPart(mesh.brain);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0xc5d0d6,
        transparent: true,
        opacity: brainVisible ? brainOpacity : 0,
        visible: brainVisible,
        roughness: 0.93,
        metalness: 0,
        clearcoat: 0.025,
        clearcoatRoughness: 0.7,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      brainMaterialRef.current = material;
      const brainObject = new THREE.Mesh(geometry, material);
      brainObject.renderOrder = 1;
      group.add(brainObject);
      geometries.push(geometry);
      materials.push(material);
    }

    if (mesh.tumour) {
      const geometry = geometryFromPart(mesh.tumour);
      const material = new THREE.MeshStandardMaterial({
        color: 0xce5263,
        visible: tumourVisible,
        emissive: 0x280a10,
        emissiveIntensity: 0.15,
        roughness: 0.72,
        metalness: 0,
        side: THREE.DoubleSide,
      });
      tumourMaterialRef.current = material;
      group.add(new THREE.Mesh(geometry, material));
      geometries.push(geometry);
      materials.push(material);
    }

    scene.add(group);
    const box = new THREE.Box3().setFromObject(group);
    if (box.isEmpty()) {
      renderer.dispose();
      renderer.domElement.remove();
      setError('The case did not contain a visible patient surface.');
      return;
    }
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    group.position.sub(center);
    const maxSize = Math.max(size.x, size.y, size.z, 1);
    camera.position.set(maxSize * 1.18, maxSize * 0.68, maxSize * 1.3);
    camera.near = Math.max(maxSize / 1000, 0.01);
    camera.far = maxSize * 16;
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.minDistance = maxSize * 0.75;
    controls.maxDistance = maxSize * 7;
    controls.update();
    sceneRef.current = { controls, camera, size: maxSize };

    const resize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let frame = 0;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      brainMaterialRef.current = null;
      tumourMaterialRef.current = null;
      sceneRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mesh, fullscreen]);

  const content = (
    <div className="anatomy-viewer">
      {!mesh && !error && <div className="viewer-loading"><LoaderCircle className="spin" size={28} /> Loading MRI-derived anatomy…</div>}
      {error && <div className="viewer-error">{error}</div>}
      {mesh && !mesh.tumour && <div className="viewer-empty">No predicted tumour surface was available for this case.</div>}
      <div className="mesh-canvas" ref={containerRef} />
      {mesh && <>
        <div className="anatomy-canvas-label"><span className="anatomy-live-dot" /> MRI-DERIVED ANATOMY · PREDICTED MASK</div>
        <div className="anatomy-side-controls">
          <button onClick={() => setBrainVisible((value) => !value)} title="Show or hide the anatomical brain surface">
            {brainVisible ? <Eye size={15} /> : <EyeOff size={15} />} <span>Brain</span>
          </button>
          <button onClick={() => setTumourVisible((value) => !value)} title="Show or hide the predicted lesion">
            {tumourVisible ? <Eye size={15} /> : <EyeOff size={15} />} <span>Prediction</span>
          </button>
          <label><span>Brain opacity</span><input aria-label="Brain surface opacity" type="range" min="0.08" max="0.9" step="0.02" value={brainOpacity} onChange={(event) => setBrainOpacity(Number(event.target.value))} /></label>
          <button onClick={() => setAutoRotate((value) => !value)} title="Toggle rotation"><Rotate3D size={15} /><span>{autoRotate ? 'Pause rotate' : 'Auto rotate'}</span></button>
          <button onClick={() => setResetToken((value) => value + 1)} title="Reset to initial camera"><RotateCcw size={15} /><span>Reset view</span></button>
        </div>
        <div className="mesh-legend anatomy-legend">
          {mesh.brain && <span><i className="legend-brain" /> MRI brain surface</span>}
          {mesh.tumour && <span><i className="legend-tumour" /> Predicted tumour mask</span>}
          <small>Drag to rotate · scroll to zoom · right-drag to pan · {mesh.units}</small>
        </div>
      </>}
    </div>
  );

  if (embedded) return <div className={fullscreen ? 'mesh-embedded mesh-fullscreen' : 'mesh-embedded'}>{content}</div>;

  return (
    <div className={fullscreen ? 'mesh-shell mesh-fullscreen' : 'mesh-shell'}>
      <div className="viewer-toolbar"><div><Rotate3D size={17} /><span>Patient-specific 3D surface</span></div>
        <button className="icon-button" onClick={() => setFullscreen((value) => !value)} title="Toggle fullscreen"><Expand size={18} /></button>
      </div>
      {content}
    </div>
  );
}
