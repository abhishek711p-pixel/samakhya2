// The Samkhya mark in 3D: the two chevrons of the logo, extruded from the traced logo outline.
// Loaded only on the home page. Falls back to the flat SVG mark when WebGL is not available.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import mark from './mark.json';

export type Hero = {setProgress(p: number): void; destroy(): void};

const shapeFrom = (pts: number[][]) => {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x - 0.41, y - 0.42) : s.moveTo(x - 0.41, y - 0.42)));
  s.closePath();
  return s;
};

export function startHero(host: HTMLElement, reduced: boolean): Hero | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  pmrem.dispose();
  scene.environmentIntensity = 0.85;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 6.2);

  const sun = new THREE.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-2.5, 4, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 6;
  Object.assign(sun.shadow.camera, {left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 15});
  scene.add(sun);

  const green = new THREE.MeshPhysicalMaterial({color: 0x4eac5c, roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12});
  const edge = new THREE.MeshPhysicalMaterial({color: 0x2f7d3d, roughness: 0.4, metalness: 0.1});
  const parts = (mark as number[][][])
    .map(pts => {
      const geo = new THREE.ExtrudeGeometry(shapeFrom(pts), {depth: 0.11, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.014, bevelSegments: 5});
      geo.translate(0, 0, -0.055);
      const mesh = new THREE.Mesh(geo, [green, edge]);
      mesh.castShadow = true;
      mesh.userData.inner = Math.max(...pts.map(p => p[0])) < 0.5;
      return mesh;
    });
  const mark3d = new THREE.Group();
  parts.forEach(p => mark3d.add(p));
  mark3d.scale.setScalar(2.35);
  const rig = new THREE.Group();
  rig.add(mark3d);
  scene.add(rig);

  // The paper the mark rests over, catching its shadow.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({opacity: 0.1}));
  floor.position.z = -1.1;
  floor.receiveShadow = true;
  scene.add(floor);

  let baseX = 0, progress = 0, eased = 0, tx = 0, ty = 0, px = 0, py = 0, raf = 0, visible = true, last = 0;
  const onMove = (e: PointerEvent) => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  };
  addEventListener('pointermove', onMove, {passive: true});

  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // On narrow screens the camera steps back so the whole mark stays in frame.
    camera.position.z = w < h ? 8.4 : 6.6;
    baseX = w < h ? 0 : Math.min(1.7, (w / h) * 0.85);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();

  const draw = (t: number) => {
    raf = 0;
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;
    eased += (progress - eased) * Math.min(1, dt * 6);
    px += (tx - px) * Math.min(1, dt * 4);
    py += (ty - py) * Math.min(1, dt * 4);
    const p = eased, time = reduced ? 0 : t / 1000;
    // Start in three-quarter view, turn to face the reader as the page scrolls.
    rig.rotation.x = -0.4 * (1 - p) + py * 0.35 + Math.sin(time * 0.7) * 0.03;
    rig.rotation.y = 0.55 * (1 - p) - 0.25 * p + px * 0.55 + Math.sin(time * 0.5) * 0.05;
    rig.rotation.z = 0.08 * (1 - p);
    rig.position.y = Math.sin(time * 0.9) * 0.05 - p * 0.15;
    rig.position.x = baseX + p * 0.3;
    // The inner chevron lifts off the outer one, showing the layers of the mark.
    parts.forEach(m => (m.position.z = m.userData.inner ? 0.12 + p * 0.5 : 0));
    renderer.render(scene, camera);
    if (visible && !reduced) raf = requestAnimationFrame(draw);
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(draw);
  });
  io.observe(host);
  raf = requestAnimationFrame(draw);

  return {
    setProgress(p) {
      progress = p;
      if (reduced && !raf) raf = requestAnimationFrame(draw);
    },
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener('pointermove', onMove);
      parts.forEach(p => p.geometry.dispose());
      green.dispose();
      edge.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
