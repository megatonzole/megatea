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

function house(root: THREE.Object3D, x: number, z: number, w = 1.6, h = 1.1, d = 1.4) {
  box(root, [w, h, d], WHITE, [x, h / 2, z]);
  box(root, [w + 0.2, 0.1, d + 0.2], CONCRETE, [x, h + 0.05, z]);
  box(root, [0.36, 0.7, 0.04], NAVY, [x - w / 4, 0.35, z + d / 2 + 0.01]);
}

function pole(group: THREE.Object3D, x: number, z: number) {
  cyl(group, 0.07, 2.9, SOIL, [x, 1.45, z]);
  box(group, [0.08, 0.08, 1.1], SOIL, [x, 2.6, z]);
  for (const dz of [-0.4, 0.4]) cyl(group, 0.045, 0.14, CONCRETE, [x, 2.7, z + dz]);
}

function storage(root: THREE.Group) {
  box(root, [7.4, 0.1, 3.4], GRASS, [0, -0.05, 0]);

  const rain = part(root, "rain", [-2.1, 1.35, 0.8]);
  house(root, -2.6, -0.3);
  box(rain, [1.9, 0.08, 0.1], STEEL, [-2.6, 1.12, 0.52], { metal: true });
  cyl(rain, 0.045, 1.0, STEEL, [-1.7, 0.62, 0.52], { metal: true });
  cyl(rain, 0.045, 0.7, STEEL, [-1.35, 0.14, 0.52], { metal: true, axis: "x" });

  const reservoir = part(root, "reservoir", [-0.5, 0.75, 0.6]);
  cyl(reservoir, 0.85, 0.6, CONCRETE, [-0.5, 0.3, 0.6]);
  cyl(reservoir, 0.78, 0.04, WAVE, [-0.5, 0.61, 0.6]);

  const tower = part(root, "tower", [1.6, 1.0, 0.2]);
  for (const [x, z] of [[1.1, 0.3], [2.1, 0.3], [1.1, -0.7], [2.1, -0.7]] as const) cyl(tower, 0.05, 2.0, STEEL, [x, 1.0, z], { metal: true });
  for (const y of [0.7, 1.4]) {
    box(tower, [1.06, 0.05, 0.05], STEEL, [1.6, y, 0.3], { metal: true });
    box(tower, [1.06, 0.05, 0.05], STEEL, [1.6, y, -0.7], { metal: true });
    box(tower, [0.05, 0.05, 1.06], STEEL, [1.1, y, -0.2], { metal: true });
    box(tower, [0.05, 0.05, 1.06], STEEL, [2.1, y, -0.2], { metal: true });
  }
  box(tower, [1.3, 0.08, 1.3], STEEL, [1.6, 2.02, -0.2], { metal: true });

  const tank = part(root, "tank", [1.6, 3.3, -0.2]);
  cyl(tank, 0.6, 1.05, NAVY, [1.6, 2.6, -0.2]);
  cyl(tank, 0.6, 0.18, NAVY, [1.6, 3.22, -0.2], { top: 0.18 });
  cyl(tank, 0.61, 0.08, LIME, [1.6, 2.65, -0.2]);

  const level = part(root, "level", [2.25, 2.9, 0.1]);
  box(level, [0.16, 0.26, 0.1], LIME, [2.22, 2.85, -0.2]);
  cyl(level, 0.02, 2.0, NAVY, [2.26, 1.75, -0.2]);

  const pumphouse = part(root, "pumphouse", [3.0, 1.05, 0.6]);
  box(pumphouse, [0.9, 0.8, 0.9], CONCRETE, [3.0, 0.4, 0.3]);
  box(pumphouse, [1.05, 0.08, 1.05], NAVY, [3.0, 0.84, 0.3]);
  box(pumphouse, [0.3, 0.55, 0.03], EMERALD, [3.0, 0.28, 0.76]);
  cyl(root, 0.045, 0.9, DEEP, [2.5, 0.12, 0.3], { metal: true, axis: "x" });
}

function distribution(root: THREE.Group) {
  box(root, [8, 0.1, 3.6], GRASS, [0, -0.05, 0]);

  const source = part(root, "source", [-3.2, 2.5, -0.6]);
  for (const [x, z] of [[-3.6, -0.2], [-2.8, -0.2], [-3.6, -1.0], [-2.8, -1.0]] as const) cyl(source, 0.05, 1.3, STEEL, [x, 0.65, z], { metal: true });
  box(source, [1.1, 0.07, 1.1], STEEL, [-3.2, 1.32, -0.6], { metal: true });
  cyl(source, 0.5, 0.9, NAVY, [-3.2, 1.8, -0.6]);
  cyl(source, 0.5, 0.15, NAVY, [-3.2, 2.33, -0.6], { top: 0.15 });

  const pipeline = part(root, "pipeline", [-1.2, 0.3, 0.9]);
  cyl(pipeline, 0.06, 1.2, DEEP, [-3.2, 0.7, 0.2], { metal: true });
  cyl(pipeline, 0.06, 0.8, DEEP, [-3.2, 0.1, 0.55], { metal: true, axis: "z" });
  cyl(pipeline, 0.06, 6.6, DEEP, [0.1, 0.1, 0.9], { metal: true, axis: "x" });
  for (const x of [-0.4, 1.6, 3.3]) cyl(pipeline, 0.045, 0.9, DEEP, [x, 0.1, 0.45], { metal: true, axis: "z" });

  const meter = part(root, "meter", [-0.4, 0.5, 0.55]);
  box(meter, [0.26, 0.2, 0.2], LIME, [-0.4, 0.2, 0.5]);
  cyl(meter, 0.08, 0.04, WHITE, [-0.4, 0.31, 0.5]);

  const connection = part(root, "connection", [-0.4, 1.5, -0.5]);
  house(connection, -0.4, -0.7);

  const kiosk = part(root, "kiosk", [1.6, 1.25, -0.4]);
  box(kiosk, [0.9, 0.9, 0.8], WAVE, [1.6, 0.45, -0.4]);
  box(kiosk, [1.1, 0.08, 1.1], NAVY, [1.6, 0.94, -0.3]);
  box(kiosk, [0.5, 0.3, 0.03], WHITE, [1.6, 0.6, 0.01]);
  for (const x of [1.4, 1.8]) cyl(kiosk, 0.025, 0.14, STEEL, [x, 0.3, 0.06], { metal: true, axis: "z" });

  const trough = part(root, "trough", [3.3, 0.55, -0.3]);
  box(trough, [1.3, 0.3, 0.5], CONCRETE, [3.3, 0.15, -0.3]);
  box(trough, [1.16, 0.04, 0.38], WAVE, [3.3, 0.3, -0.3]);
}

function backup(root: THREE.Group) {
  box(root, [6.4, 0.1, 3], CONCRETE, [0, -0.05, 0]);
  box(root, [5.2, 2.4, 0.15], WHITE, [0.4, 1.2, -0.9]);

  const mains = part(root, "mains", [-2.8, 2.75, 0]);
  pole(mains, -2.8, -0.2);
  const wire = cyl(mains, 0.015, 0.9, NAVY, [-2.45, 2.45, -0.5], { axis: "x" });
  wire.rotation.z = Math.PI / 2 - 0.4;

  const sw = part(root, "switch", [-1.4, 1.85, -0.7]);
  box(sw, [0.5, 0.6, 0.16], STEEL, [-1.4, 1.5, -0.75], { metal: true });
  box(sw, [0.12, 0.22, 0.04], NAVY, [-1.4, 1.5, -0.66]);

  const inverter = part(root, "inverter", [-0.3, 2.05, -0.7]);
  box(inverter, [0.7, 0.9, 0.22], EMERALD, [-0.3, 1.5, -0.72]);
  box(inverter, [0.3, 0.16, 0.02], LIME, [-0.3, 1.7, -0.6]);

  const battery = part(root, "battery", [1.2, 1.5, 0.1]);
  box(battery, [1.3, 1.3, 0.6], STEEL, [1.2, 0.65, -0.4], { metal: true, opacity: 0.35 });
  for (const y of [0.25, 0.65, 1.05]) for (const x of [0.85, 1.55]) box(battery, [0.55, 0.3, 0.5], NAVY, [x, y, -0.4]);

  const bms = part(root, "bms", [2.05, 1.5, -0.1]);
  box(bms, [0.22, 0.34, 0.12], LIME, [1.98, 1.15, -0.4]);

  const ups = part(root, "ups", [2.6, 0.75, 0.6]);
  box(ups, [0.3, 0.55, 0.6], NAVY, [2.6, 0.28, 0.5]);
  box(ups, [0.04, 0.08, 0.3], LIME, [2.44, 0.42, 0.5]);

  cyl(root, 0.02, 3.2, NAVY, [-0.1, 1.0, -0.8], { axis: "x" });
}

function heating(root: THREE.Group) {
  box(root, [4.6, 1.2, 3], WHITE, [0, 0.6, 0]);
  box(root, [4.9, 0.12, 3.3], CONCRETE, [0, 1.26, 0]);

  const collector = part(root, "collector", [-0.2, 1.95, 0.7]);
  const plate = box(collector, [1.9, 0.06, 1.5], DEEP, [0, 1.75, 0.5], { metal: true });
  plate.rotation.x = 0.5;
  for (let i = 0; i < 8; i++) {
    const tube = cyl(collector, 0.045, 1.45, NAVY, [-0.8 + i * 0.23, 1.8, 0.5], { metal: true, axis: "z" });
    tube.rotation.x = Math.PI / 2 + 0.5;
  }
  for (const x of [-0.85, 0.85]) box(collector, [0.05, 0.75, 0.05], STEEL, [x, 1.68, -0.1], { metal: true });

  const tank = part(root, "tank", [0, 2.55, -0.15]);
  cyl(tank, 0.3, 2.1, STEEL, [0, 2.2, -0.15], { metal: true, axis: "x" });
  for (const x of [-1.07, 1.07]) cyl(tank, 0.305, 0.06, LIME, [x, 2.2, -0.15], { axis: "x" });

  const cold = part(root, "cold", [-1.5, 1.85, 0.2]);
  cyl(cold, 0.04, 0.9, WAVE, [-1.5, 1.75, -0.15], { metal: true });
  cyl(cold, 0.04, 0.5, WAVE, [-1.28, 2.2, -0.15], { metal: true, axis: "x" });

  const hot = part(root, "hot", [1.5, 1.85, 0.2]);
  cyl(hot, 0.04, 0.9, 0xb3541e, [1.5, 1.75, -0.15], { metal: true });
  cyl(hot, 0.04, 0.5, 0xb3541e, [1.28, 2.2, -0.15], { metal: true, axis: "x" });
}

function lighting(root: THREE.Group) {
  box(root, [5, 0.1, 2.6], GRASS, [0, -0.05, 0]);
  box(root, [5, 0.04, 1.0], 0x55626a, [0, 0.01, 0.6]);
  for (const x of [-1.6, -0.5, 0.6, 1.7]) box(root, [0.5, 0.01, 0.06], WHITE, [x, 0.035, 0.6]);

  const poleGroup = part(root, "pole", [0.08, 1.6, -0.5]);
  cyl(poleGroup, 0.07, 3.6, STEEL, [0, 1.8, -0.6], { metal: true });
  box(poleGroup, [0.4, 0.1, 0.4], CONCRETE, [0, 0.05, -0.6]);
  box(poleGroup, [0.07, 0.07, 1.0], STEEL, [0, 3.45, -0.15], { metal: true });

  const panel = part(root, "panel", [0, 4.05, -0.6]);
  const pv = box(panel, [1.1, 0.05, 0.8], DEEP, [0, 3.8, -0.6], { metal: true });
  pv.rotation.x = 0.4;

  const battery = part(root, "battery", [0.2, 2.9, -0.6]);
  box(battery, [0.3, 0.45, 0.22], NAVY, [0, 2.85, -0.6]);
  box(battery, [0.31, 0.06, 0.23], LIME, [0, 2.95, -0.6]);

  const lamp = part(root, "lamp", [0, 3.3, 0.4]);
  box(lamp, [0.34, 0.08, 0.5], NAVY, [0, 3.42, 0.45]);
  box(lamp, [0.28, 0.03, 0.42], 0xfff3b0, [0, 3.37, 0.45]);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.3, 24, 1, true), material(0xfff3b0, { opacity: 0.16 }));
  beam.position.set(0, 1.7, 0.45);
  lamp.add(beam);
}

function generator(root: THREE.Group) {
  box(root, [7.6, 0.1, 3.4], GRASS, [0, -0.05, 0]);

  const building = part(root, "building", [2.4, 0.9, 0.55]);
  house(building, 1.6, -0.4, 2.2, 1.4, 1.8);

  const solar = part(root, "solar", [1.6, 2.1, -0.3]);
  for (const x of [1.05, 2.15]) {
    const p = box(solar, [0.95, 0.05, 1.0], DEEP, [x, 1.72, -0.4], { metal: true });
    p.rotation.x = 0.3;
  }

  const ats = part(root, "ats", [0.25, 1.3, 0.55]);
  box(ats, [0.45, 0.6, 0.16], STEEL, [0.4, 0.95, 0.56], { metal: true });
  box(ats, [0.14, 0.2, 0.03], LIME, [0.4, 1.0, 0.65]);

  const genset = part(root, "genset", [-1.5, 1.2, 0.5]);
  box(genset, [1.9, 0.12, 1.0], CONCRETE, [-1.5, 0.06, 0.4]);
  box(genset, [1.7, 0.85, 0.8], EMERALD, [-1.5, 0.55, 0.4]);
  box(genset, [0.5, 0.3, 0.02], NAVY, [-1.9, 0.65, 0.81]);
  for (let i = 0; i < 5; i++) box(genset, [0.04, 0.4, 0.02], NAVY, [-1.3 + i * 0.14, 0.6, 0.81]);
  cyl(genset, 0.05, 0.6, STEEL, [-0.85, 1.25, 0.2], { metal: true });
  cyl(root, 0.03, 1.1, NAVY, [-0.15, 0.3, 0.6], { axis: "x" });

  const mains = part(root, "mains", [-3.2, 2.75, -0.6]);
  pole(mains, -3.2, -0.8);
  const wire = cyl(mains, 0.015, 3.9, NAVY, [-1.35, 2.0, -0.6], { axis: "x" });
  wire.rotation.z = Math.PI / 2 - 0.32;
}

function electrical(root: THREE.Group) {
  box(root, [6.6, 0.1, 3.2], CONCRETE, [0, -0.05, 0.3]);
  box(root, [5.6, 2.4, 0.15], WHITE, [0, 1.2, -0.9]);
  box(root, [5.8, 0.1, 0.5], CONCRETE, [0, 2.45, -0.8]);

  const panel = part(root, "panel", [-1.4, 2.05, -0.7]);
  box(panel, [0.8, 1.1, 0.24], NAVY, [-1.4, 1.35, -0.72]);
  for (const y of [1.15, 1.4, 1.65]) for (const x of [-1.6, -1.4, -1.2]) box(panel, [0.12, 0.14, 0.02], WHITE, [x, y, -0.59]);
  box(panel, [0.3, 0.08, 0.02], LIME, [-1.4, 1.82, -0.59]);

  const wiring = part(root, "wiring", [0.3, 2.15, -0.7]);
  cyl(wiring, 0.03, 3.4, STEEL, [0.35, 2.05, -0.8], { metal: true, axis: "x" });
  cyl(wiring, 0.03, 0.2, STEEL, [-1.35, 1.98, -0.8], { metal: true });
  cyl(wiring, 0.03, 1.75, STEEL, [2.05, 1.18, -0.8], { metal: true });
  box(wiring, [0.16, 0.16, 0.06], WHITE, [0.6, 1.2, -0.8]);
  cyl(wiring, 0.03, 0.85, STEEL, [0.6, 1.63, -0.8], { metal: true });

  const motor = part(root, "motor", [2.05, 0.75, 0.1]);
  box(motor, [0.9, 0.12, 0.6], CONCRETE, [2.05, 0.06, -0.1]);
  cyl(motor, 0.26, 0.7, EMERALD, [2.05, 0.4, -0.1], { metal: true, axis: "x" });
  cyl(motor, 0.06, 0.25, STEEL, [2.5, 0.4, -0.1], { metal: true, axis: "x" });
  box(motor, [0.2, 0.14, 0.2], NAVY, [2.0, 0.7, -0.1]);

  const earthing = part(root, "earthing", [-2.6, 0.45, 0.2]);
  cyl(earthing, 0.03, 0.9, 0xb3541e, [-2.6, -0.2, 0.2], { metal: true });
  box(earthing, [0.3, 0.06, 0.3], LIME, [-2.6, 0.03, 0.2]);
  cyl(earthing, 0.015, 1.5, EMERALD, [-2.0, 0.5, -0.4], { axis: "x" });

  const lightning = part(root, "lightning", [2.5, 3.55, -0.8]);
  cyl(lightning, 0.025, 1.0, STEEL, [2.5, 3.0, -0.8], { metal: true });
  cyl(lightning, 0.05, 0.12, LIME, [2.5, 3.5, -0.8], { top: 0.005 });
}

function smart(root: THREE.Group) {
  box(root, [7, 0.1, 3.2], GRASS, [0, -0.05, 0]);

  for (const [x, z] of [[-2.9, 0.3], [-2.1, 0.3], [-2.9, -0.5], [-2.1, -0.5]] as const) cyl(root, 0.05, 1.3, STEEL, [x, 0.65, z], { metal: true });
  box(root, [1.1, 0.07, 1.1], STEEL, [-2.5, 1.32, -0.1], { metal: true });
  cyl(root, 0.5, 1.0, NAVY, [-2.5, 1.85, -0.1], { opacity: 0.55 });
  cyl(root, 0.47, 0.55, WAVE, [-2.5, 1.64, -0.1], { opacity: 0.8 });

  const level = part(root, "level", [-2.5, 2.6, -0.1]);
  cyl(level, 0.1, 0.14, LIME, [-2.5, 2.42, -0.1]);
  cyl(level, 0.015, 0.5, NAVY, [-2.5, 2.1, -0.1]);

  const controller = part(root, "controller", [-0.9, 1.25, 0.3]);
  box(controller, [0.7, 0.4, 0.5], EMERALD, [-0.9, 0.2, 0.3]);
  cyl(controller, 0.04, 0.6, STEEL, [-0.9, 0.7, 0.3], { metal: true });
  box(controller, [0.4, 0.5, 0.16], NAVY, [-0.9, 1.0, 0.3]);
  box(controller, [0.18, 0.12, 0.02], LIME, [-0.9, 1.08, 0.39]);
  cyl(root, 0.05, 1.3, DEEP, [-1.7, 0.12, 0.3], { metal: true, axis: "x" });

  const meter = part(root, "meter", [0.3, 0.55, 0.3]);
  cyl(root, 0.05, 1.6, DEEP, [0.25, 0.12, 0.3], { metal: true, axis: "x" });
  box(meter, [0.3, 0.24, 0.22], LIME, [0.3, 0.2, 0.3]);
  cyl(meter, 0.09, 0.04, WHITE, [0.3, 0.33, 0.3]);

  const energy = part(root, "energy", [1.6, 1.3, -0.5]);
  const pv = box(energy, [1.1, 0.05, 1.0], DEEP, [1.6, 0.95, -0.6], { metal: true });
  pv.rotation.x = 0.45;
  cyl(energy, 0.04, 0.9, STEEL, [1.6, 0.45, -0.6], { metal: true });

  const alerts = part(root, "alerts", [2.9, 2.0, 0.3]);
  box(alerts, [0.62, 1.2, 0.07], NAVY, [2.9, 1.2, 0.3]);
  box(alerts, [0.52, 0.98, 0.02], WHITE, [2.9, 1.22, 0.345]);
  box(alerts, [0.42, 0.14, 0.02], LIME, [2.9, 1.5, 0.36]);
  box(alerts, [0.42, 0.14, 0.02], WAVE, [2.9, 1.28, 0.36]);
  box(alerts, [0.3, 0.1, 0.3], CONCRETE, [2.9, 0.55, 0.3]);
}

const builders: Record<SystemId, (root: THREE.Group) => void> = {
  borehole,
  pumping,
  solar,
  treatment,
  storage,
  distribution,
  backup,
  heating,
  lighting,
  generator,
  electrical,
  smart,
};

export function buildScene(id: SystemId): THREE.Group {
  const root = new THREE.Group();
  builders[id](root);
  return root;
}
