import * as THREE from 'three';
import type { PuzzleRuntime, ZoneDef } from '../types';
import {
  buildPlatformMesh,
  buildPropMesh,
  buildPuzzleVisual,
  buildRampMesh,
  updatePuzzleVisual,
  type AnimatedProp,
  type PuzzleVisual,
} from '../art/props';
import { createSeaMaterial } from '../art/shaders';

export interface BuiltZoneVisuals {
  root: THREE.Group;
  seaMesh: THREE.Mesh;
  seaMat: THREE.ShaderMaterial;
  platformMeshes: Map<string, THREE.Group>;
  puzzleVisuals: Map<string, PuzzleVisual>;
  animatedProps: AnimatedProp[];
}

export function buildZoneVisuals(
  scene: THREE.Scene,
  zone: ZoneDef,
  puzzles: PuzzleRuntime[],
  previous?: BuiltZoneVisuals | null,
): BuiltZoneVisuals {
  if (previous) {
    scene.remove(previous.root);
    previous.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }

  const root = new THREE.Group();
  const platformMeshes = new Map<string, THREE.Group>();
  const puzzleVisuals = new Map<string, PuzzleVisual>();
  const animatedProps: AnimatedProp[] = [];

  // Stylized infinite sea / magma / cloud plane below the floating islands
  const seaMat = createSeaMaterial(zone.waterKind);
  const seaGeo = new THREE.PlaneGeometry(340, 340, 64, 64);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMesh = new THREE.Mesh(seaGeo, seaMat);
  seaMesh.position.y = zone.waterLevel;
  root.add(seaMesh);

  // Distant atmospheric silhouette islands floating on the horizon for breathtaking depth!
  const distantRockMat = new THREE.MeshStandardMaterial({
    color: zone.act === 1 ? 0x7e949c : zone.act === 2 ? 0x3a253b : zone.act === 3 ? 0x10294a : zone.act === 4 ? 0x4b3e6e : 0x261a3b,
    roughness: 0.9,
    flatShading: true,
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.25;
    const dist = 72 + (i % 3) * 24;
    const rad = 5 + (i % 4) * 3.5;
    const h = 8 + (i % 3) * 5;
    const isl = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 0.85, 2.2, 8), distantRockMat);
    const bot = new THREE.Mesh(new THREE.ConeGeometry(rad * 0.85, h, 7), distantRockMat);
    bot.rotation.x = Math.PI;
    bot.position.y = -1.1 - h * 0.5;
    isl.add(top, bot);
    isl.position.set(Math.cos(a) * dist, (i % 5) * 4 - 4, Math.sin(a) * dist - 12);
    root.add(isl);
  }

  // Build platforms
  for (const p of zone.platforms) {
    const mesh = buildPlatformMesh(p, zone.act);
    mesh.visible = p.initiallyActive !== false;
    platformMeshes.set(p.id, mesh);
    root.add(mesh);
  }

  // Build stair ramps
  for (const r of zone.ramps) {
    root.add(buildRampMesh(r, zone.act));
  }

  // Build environmental props & set-dressing
  for (const pr of zone.props) {
    root.add(buildPropMesh(pr, zone.act, animatedProps));
  }

  // Build interactive puzzle objects
  for (const pz of puzzles) {
    const vis = buildPuzzleVisual(pz);
    puzzleVisuals.set(pz.id, vis);
    root.add(vis.root);
  }

  scene.add(root);
  return { root, seaMesh, seaMat, platformMeshes, puzzleVisuals, animatedProps };
}

export function updateZoneVisuals(
  built: BuiltZoneVisuals,
  puzzles: PuzzleRuntime[],
  platformStates: Map<string, { x: number; y: number; z: number; active: boolean; angle: number }>,
  waterOffsetY: number,
  zoneWaterLevel: number,
  time: number,
): void {
  built.seaMat.uniforms.uTime.value = time;
  built.seaMesh.position.y = zoneWaterLevel + waterOffsetY;

  for (const [id, st] of platformStates) {
    const mesh = built.platformMeshes.get(id);
    if (!mesh) continue;
    mesh.visible = st.active;
    mesh.position.set(st.x, st.y, st.z);
    mesh.rotation.y = st.angle;
  }

  for (const pz of puzzles) {
    const vis = built.puzzleVisuals.get(pz.id);
    if (vis) updatePuzzleVisual(vis, pz, time);
  }

  for (const a of built.animatedProps) {
    if (a.kind === 'sway') {
      a.mesh.rotation.z = Math.sin(time * 1.4 + a.phase) * 0.06;
      a.mesh.rotation.x = Math.cos(time * 1.1 + a.phase) * 0.04;
    } else if (a.kind === 'jellyfish') {
      a.mesh.position.y = a.baseY + Math.sin(time * 1.1 + a.phase) * 1.15;
      a.mesh.scale.y = 0.94 + Math.sin(time * 2.2 + a.phase) * 0.08;
    } else if (a.kind === 'spin') {
      a.mesh.rotation.y = time * 0.14 + a.phase;
      a.mesh.rotation.x = Math.sin(time * 0.1 + a.phase) * 0.18;
    } else if (a.kind === 'bob') {
      a.mesh.position.y = a.baseY + Math.sin(time * 1.8 + a.phase) * 0.28;
      a.mesh.rotation.y = time * 0.8;
    } else if (a.kind === 'waterfall' && a.mat) {
      a.mat.uniforms.uTime.value = time;
    }
  }
}
