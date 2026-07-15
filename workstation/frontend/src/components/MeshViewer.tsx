import { Expand, LoaderCircle, Rotate3D } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { api } from '../api';
import type { MeshPart, MeshPayload } from '../types';

function geometryFromPart(part: MeshPart): THREE.BufferGeometry {
  const vertices = new Float32Array(part.vertices.flat());
  const indices = new Uint32Array(part.faces.flat());
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

export function MeshViewer({ caseId, embedded = false }: { caseId: string; embedded?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mesh, setMesh] = useState<MeshPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    let active = true;
    api.mesh(caseId)
      .then((payload) => active && setMesh(payload))
      .catch((requestError) => active && setError(requestError instanceof Error ? requestError.message : 'Could not load the 3D mesh.'));
    return () => { active = false; };
  }, [caseId]);

  useEffect(() => {
    if (!mesh || !containerRef.current) return;
    const container = containerRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#071421');

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 10000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.7;

    scene.add(new THREE.HemisphereLight(0xbde7ff, 0x102030, 2.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(1, 1, 2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x47d7c5, 2.0);
    rimLight.position.set(-2, 0.5, -1);
    scene.add(rimLight);

    const group = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    if (mesh.brain) {
      const geometry = geometryFromPart(mesh.brain);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0x80b7d8,
        transparent: true,
        opacity: 0.16,
        roughness: 0.5,
        metalness: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      group.add(new THREE.Mesh(geometry, material));
      geometries.push(geometry);
      materials.push(material);
    }

    if (mesh.tumour) {
      const geometry = geometryFromPart(mesh.tumour);
      const material = new THREE.MeshPhysicalMaterial({
        color: 0xf05252,
        emissive: 0x471111,
        emissiveIntensity: 0.85,
        roughness: 0.28,
        metalness: 0.05,
        clearcoat: 0.5,
        side: THREE.DoubleSide,
      });
      group.add(new THREE.Mesh(geometry, material));
      geometries.push(geometry);
      materials.push(material);
    }

    scene.add(group);
    const box = new THREE.Box3().setFromObject(group);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    group.position.sub(center);
    const maxSize = Math.max(size.x, size.y, size.z, 1);
    camera.position.set(maxSize * 1.2, maxSize * 0.75, maxSize * 1.35);
    camera.near = maxSize / 1000;
    camera.far = maxSize * 20;
    camera.updateProjectionMatrix();
    controls.target.set(0, 0, 0);
    controls.update();

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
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
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mesh, fullscreen]);

  const content = (
    <>
      {!mesh && !error && <div className="viewer-loading"><LoaderCircle className="spin" size={28} /> Loading 3D mesh…</div>}
      {error && <div className="viewer-error">{error}</div>}
      {mesh && !mesh.tumour && <div className="viewer-empty">No connected tumour surface exceeded the threshold.</div>}
      <div className="mesh-canvas" ref={containerRef} />
      {mesh && (
        <div className="mesh-legend">
          {mesh.brain && <span><i className="legend-brain" /> Brain boundary</span>}
          {mesh.tumour && <span><i className="legend-tumour" /> Predicted tumour</span>}
          <small>Units: {mesh.units}</small>
        </div>
      )}
    </>
  );

  if (embedded) return <div className="mesh-embedded">{content}</div>;

  return (
    <div className={fullscreen ? 'mesh-shell mesh-fullscreen' : 'mesh-shell'}>
      <div className="viewer-toolbar">
        <div><Rotate3D size={17} /><span>Interactive 3D surface</span></div>
        <button className="icon-button" onClick={() => setFullscreen((value) => !value)} title="Toggle fullscreen">
          <Expand size={18} />
        </button>
      </div>
      {content}
    </div>
  );
}
