import * as THREE from "three";
import type { SystemId } from "./systems";

// The models are built from simple shapes in code: there are no downloaded
// model files to license or load. They are schematic, not to scale.

const NAVY = 0x0b263b;
const EMERALD = 0x16711e;
const LIME = 0x84cb3e;
const WAVE = 0x2a9cc4;
const DEEP = 0x0b5c8a;
const STEEL = 0x9fb1bb;
const CONCRETE = 0xc9d2d6;
const WHITE = 0xf4f8fa;
const SOIL = 0x8a6a4a;
const ROCK = 0xa89c8c;
const BEDROCK = 0x6f6a66;
const GRAVEL = 0xd6c08f;
const GRASS = 0x9cc48a;

type Opts = { opacity?: number; metal?: boolean };

function material(color: number, opts: Opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.metal ? 0.35 : 0.8,
    metalness: opts.metal ? 0.6 : 0.05,
    transparent: opts.opacity !== undefined,
    opacity: opts.opacity ?? 1,
  });
  m.userData.baseOpacity = opts.opacity ?? 1;
  return m;
}

function box(parent: THREE.Object3D, size: [number, number, number], color: number, at: [number, number, number], opts?: Opts) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, opts));
  mesh.position.set(...at);
  parent.add(mesh);
  return mesh;
}

function cyl(
  parent: THREE.Object3D,
  radius: number,
  height: number,
  color: number,
  at: [number, number, number],
  opts?: Opts & { axis?: "x" | "z"; top?: number },
) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(opts?.top ?? radius, radius, height, 28), material(color, opts));
  mesh.position.set(...at);
  if (opts?.axis === "x") mesh.rotation.z = Math.PI / 2;
  if (opts?.axis === "z") mesh.rotation.x = Math.PI / 2;
  parent.add(mesh);
  return mesh;
}

/** A group whose meshes belong to one explained part. `anchor` is where its marker sits. */
function part(root: THREE.Group, id: string, anchor: [number, number, number]) {
  const group = new THREE.Group();
  group.userData.partId = id;
  group.userData.anchor = new THREE.Vector3(...anchor);
  root.add(group);
  return group;
}

function borehole(root: THREE.Group) {
  // Ground shown as a cutaway behind the borehole.
  box(root, [4.4, 0.5, 1.3], SOIL, [0, -0.25, -0.65]);
  box(root, [4.4, 1.6, 1.3], ROCK, [0, -1.3, -0.65]);
  box(root, [4.4, 0.5, 1.3], BEDROCK, [0, -3.75, -0.65]);
  box(root, [4.4, 0.06, 1.3], GRASS, [0, 0.03, -0.65]);

  const aquifer = part(root, "aquifer", [-1.5, -2.8, 0]);
  box(aquifer, [4.4, 1.4, 1.3], WAVE, [0, -2.8, -0.65], { opacity: 0.85 });

  const seal = part(root, "seal", [0.36, -0.5, 0.2]);
  cyl(seal, 0.36, 0.95, CONCRETE, [0, -0.48, 0]);

  const casing = part(root, "casing", [0.22, -1.5, 0.15]);
  cyl(casing, 0.2, 2.2, STEEL, [0, -1.1, 0], { metal: true });

  const gravel = part(root, "gravel", [0.42, -3.1, 0.2]);
  cyl(gravel, 0.4, 1.3, GRAVEL, [0, -2.85, 0], { opacity: 0.6 });

  const screen = part(root, "screen", [0.22, -2.6, 0.2]);
  cyl(screen, 0.2, 1.2, LIME, [0, -2.8, 0], { metal: true });
  for (let i = 0; i < 9; i++) cyl(screen, 0.205, 0.03, NAVY, [0, -2.3 - i * 0.125, 0]);

  const wellhead = part(root, "wellhead", [0, 0.55, 0]);
  box(wellhead, [1.3, 0.12, 1.3], CONCRETE, [0, 0.06, 0]);
  cyl(wellhead, 0.22, 0.4, NAVY, [0, 0.32, 0], { metal: true });
  cyl(wellhead, 0.3, 0.06, EMERALD, [0, 0.55, 0], { metal: true });
}

function pumping(root: THREE.Group) {
  box(root, [7.2, 0.1, 2.6], GRASS, [0, -0.05, -1.3]);
  box(root, [7.2, 3.3, 0.2], SOIL, [0, -1.75, -0.1], { opacity: 0.35 });
  // Borehole casing, see-through so the pump is visible.
  cyl(root, 0.26, 3.2, STEEL, [0, -1.6, 0.3], { opacity: 0.25 });
  cyl(root, 0.25, 1.2, WAVE, [0, -2.6, 0.3], { opacity: 0.45 });
  box(root, [0.9, 0.1, 0.9], CONCRETE, [0, 0.05, 0.3]);

  const pump = part(root, "pump", [0.2, -2.4, 0.45]);
  cyl(pump, 0.15, 0.7, EMERALD, [0, -2.3, 0.3], { metal: true });
  cyl(pump, 0.15, 0.5, NAVY, [0, -2.92, 0.3], { metal: true });
  cyl(pump, 0.16, 0.06, LIME, [0, -2.66, 0.3]);

  const riser = part(root, "riser", [0.1, -1.0, 0.4]);
  cyl(riser, 0.06, 2.45, DEEP, [0, -0.72, 0.3], { metal: true });
  cyl(riser, 0.06, 2.4, DEEP, [1.2, 0.5, 0.3], { metal: true, axis: "x" });
  cyl(riser, 0.06, 1.9, DEEP, [2.4, 1.45, 0.3], { metal: true });
  cyl(riser, 0.09, 0.12, NAVY, [0, 0.5, 0.3], { metal: true });

  const panel = part(root, "panel", [-1.3, 1.25, -0.4]);
  cyl(panel, 0.05, 0.9, STEEL, [-1.3, 0.45, -0.5], { metal: true });
  box(panel, [0.55, 0.75, 0.22], NAVY, [-1.3, 1.1, -0.5]);
  box(panel, [0.2, 0.12, 0.02], LIME, [-1.3, 1.25, -0.38]);
  box(panel, [0.08, 0.08, 0.02], WHITE, [-1.42, 0.98, -0.38]);
  box(panel, [0.08, 0.08, 0.02], WHITE, [-1.18, 0.98, -0.38]);

  const array = part(root, "array", [-2.8, 1.35, -1.0]);
  for (const x of [-3.35, -2.25]) {
    const p = box(array, [1.0, 0.05, 1.5], DEEP, [x, 0.95, -1.2], { metal: true });
    p.rotation.x = 0.45;
    cyl(array, 0.04, 0.9, STEEL, [x, 0.45, -1.2], { metal: true });
  }

  const tank = part(root, "tank", [2.4, 2.75, -0.6]);
  for (const [x, z] of [[1.85, -0.25], [2.95, -0.25], [1.85, -1.35], [2.95, -1.35]] as const) cyl(tank, 0.05, 1.5, STEEL, [x, 0.75, z], { metal: true });
  box(tank, [1.4, 0.08, 1.4], STEEL, [2.4, 1.52, -0.8], { metal: true });
  cyl(tank, 0.65, 1.15, NAVY, [2.4, 2.14, -0.8]);
  cyl(tank, 0.65, 0.2, NAVY, [2.4, 2.82, -0.8], { top: 0.2 });
  cyl(tank, 0.66, 0.08, LIME, [2.4, 2.2, -0.8]);
}

function solar(root: THREE.Group) {
  box(root, [7, 0.1, 3.6], GRASS, [0, -0.05, 0]);

  // Building
  box(root, [2.8, 1.5, 2.2], WHITE, [0, 0.75, 0]);
  box(root, [3.0, 0.1, 2.4], CONCRETE, [0, 1.55, 0]);
  box(root, [0.5, 0.95, 0.04], NAVY, [-0.9, 0.48, 1.11]);
  box(root, [0.6, 0.45, 0.04], WAVE, [-0.05, 0.95, 1.11], { opacity: 0.8 });

  const array = part(root, "array", [0, 2.2, 0.2]);
  for (const x of [-0.95, 0, 0.95]) {
    for (const z of [-0.55, 0.55]) {
      const p = box(array, [0.85, 0.05, 0.9], DEEP, [x, 1.86, z], { metal: true });
      p.rotation.x = 0.35;
      box(array, [0.06, 0.26, 0.06], STEEL, [x, 1.72, z - 0.3], { metal: true });
    }
  }

  const inverter = part(root, "inverter", [0.75, 1.25, 1.2]);
  box(inverter, [0.4, 0.55, 0.16], EMERALD, [0.75, 0.9, 1.18]);
  box(inverter, [0.2, 0.1, 0.02], LIME, [0.75, 1.02, 1.27]);

  const loads = part(root, "loads", [1.2, 0.6, 1.2]);
  box(loads, [0.3, 0.4, 0.1], STEEL, [1.2, 0.35, 1.15], { metal: true });
  for (const x of [1.12, 1.2, 1.28]) box(loads, [0.05, 0.12, 0.02], NAVY, [x, 0.38, 1.21]);

  const battery = part(root, "battery", [2.05, 1.15, 0.6]);
  box(battery, [0.6, 1.0, 0.5], NAVY, [2.05, 0.5, 0.6]);
  box(battery, [0.62, 0.08, 0.52], LIME, [2.05, 0.8, 0.6]);
  box(battery, [0.5, 0.06, 0.4], CONCRETE, [2.05, -0.0, 0.6]);

  const grid = part(root, "grid", [-2.7, 2.75, 0.4]);
  cyl(grid, 0.07, 2.9, SOIL, [-2.7, 1.45, 0.4]);
  box(grid, [0.08, 0.08, 1.1], SOIL, [-2.7, 2.6, 0.4]);
  for (const z of [0.0, 0.8]) cyl(grid, 0.045, 0.14, CONCRETE, [-2.7, 2.7, z]);
  const wire = cyl(grid, 0.015, 1.75, NAVY, [-1.95, 2.05, 0.6], { axis: "x" });
  wire.rotation.z = Math.PI / 2 - 0.72;
}

function vessel(group: THREE.Object3D, x: number, color: number, band: number) {
  cyl(group, 0.3, 1.2, color, [x, 0.75, 0]);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), material(color));
  dome.position.set(x, 1.35, 0);
  group.add(dome);
  cyl(group, 0.31, 0.08, band, [x, 0.9, 0]);
  cyl(group, 0.1, 0.16, NAVY, [x, 1.7, 0], { metal: true });
  cyl(group, 0.2, 0.15, STEEL, [x, 0.12, 0], { metal: true });
}

function treatment(root: THREE.Group) {
  box(root, [7.6, 0.1, 2.0], CONCRETE, [0, -0.05, 0]);
  // Pipework linking the stages.
  cyl(root, 0.045, 6.0, DEEP, [0, 0.28, 0.45], { metal: true, axis: "x" });

  const raw = part(root, "raw", [-3.1, 1.6, 0]);
  cyl(raw, 0.55, 1.3, DEEP, [-3.1, 0.65, 0]);
  cyl(raw, 0.55, 0.16, DEEP, [-3.1, 1.38, 0], { top: 0.18 });
  cyl(raw, 0.56, 0.08, STEEL, [-3.1, 0.7, 0]);

  const media = part(root, "media", [-2.0, 1.95, 0]);
  vessel(media, -2.0, NAVY, LIME);

  const carbon = part(root, "carbon", [-1.15, 1.95, 0]);
  vessel(carbon, -1.15, 0x2b3a42, STEEL);

  const softener = part(root, "softener", [-0.3, 1.95, 0]);
  vessel(softener, -0.3, EMERALD, LIME);
  cyl(softener, 0.22, 0.6, WHITE, [-0.3, 0.3, -0.6]);

  const ro = part(root, "ro", [0.95, 1.45, 0]);
  box(ro, [1.3, 0.06, 0.6], STEEL, [0.95, 0.1, 0], { metal: true });
  for (const x of [0.38, 1.52]) box(ro, [0.06, 1.2, 0.5], STEEL, [x, 0.65, 0], { metal: true });
  for (const y of [0.45, 0.8, 1.15]) {
    cyl(ro, 0.13, 1.2, WHITE, [0.95, y, 0], { axis: "x" });
    cyl(ro, 0.135, 0.06, WAVE, [0.5, y, 0], { axis: "x" });
    cyl(ro, 0.135, 0.06, WAVE, [1.4, y, 0], { axis: "x" });
  }

  const uv = part(root, "uv", [2.05, 1.05, 0]);
  cyl(uv, 0.09, 0.85, STEEL, [2.05, 0.8, 0], { metal: true, axis: "x" });
  cyl(uv, 0.095, 0.3, LIME, [2.05, 0.8, 0], { axis: "x", opacity: 0.85 });
  for (const x of [1.75, 2.35]) cyl(uv, 0.03, 0.75, STEEL, [x, 0.38, 0], { metal: true });

  const treated = part(root, "treated", [3.1, 1.6, 0]);
  cyl(treated, 0.55, 1.3, WAVE, [3.1, 0.65, 0]);
  cyl(treated, 0.55, 0.16, WAVE, [3.1, 1.38, 0], { top: 0.18 });
  cyl(treated, 0.56, 0.08, LIME, [3.1, 0.7, 0]);
}

const builders: Record<SystemId, (root: THREE.Group) => void> = { borehole, pumping, solar, treatment };

export function buildScene(id: SystemId): THREE.Group {
  const root = new THREE.Group();
  builders[id](root);
  return root;
}
