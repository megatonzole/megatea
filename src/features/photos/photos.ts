// Photographs and clips supplied by the owner on 24 December 2026 (25 photographs, 4 clips).
// Captions describe only what can be seen: no client, place, date or size is
// claimed. Each photograph belongs to one service, so service pages never repeat one.

export type Photo = {
  id: string;
  width: number;
  height: number;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  title: string;
  caption: string;
  service: string;
};

export type Clip = { id: string; title: string; caption: string; service: string; portrait: boolean };

export const photos: Photo[] = [
  {
    id: "wellhead",
    width: 960,
    height: 1280,
    alt: "Two men bending over a capped borehole head on a mound of grey drill cuttings.",
    title: "At the borehole head",
    caption: "Fitting the head of a borehole. The grey material around it is rock cuttings brought up during drilling.",
    service: "borehole-drilling-construction",
  },
  {
    id: "borehole-flowing",
    width: 1200,
    height: 1600,
    alt: "Clear water pouring from the outlet pipe of a borehole while three men look on.",
    title: "Water at the surface",
    caption: "Water flowing from the outlet of a borehole in open bush country.",
    service: "borehole-drilling-construction",
  },
  {
    id: "borehole-discharge",
    width: 1200,
    height: 1600,
    alt: "A strong stream of water discharging from a steel pipe into a stone-lined chamber.",
    title: "Pumping under observation",
    caption: "Water discharging from a borehole pipe inside its chamber while the flow is watched.",
    service: "borehole-testing-inspection",
  },
  {
    id: "borehole-bucket",
    width: 960,
    height: 1280,
    alt: "A man holding a bucket under the outlet of a borehole as water pours out, in dry open country.",
    title: "Catching the flow",
    caption: "A bucket held under the outlet of a borehole as the water comes out.",
    service: "borehole-testing-inspection",
  },
  {
    id: "submersible-pump",
    width: 1200,
    height: 1600,
    alt: "A long stainless-steel submersible pump hanging from a rig, with its cable, above a borehole.",
    title: "Submersible pump going in",
    caption: "A submersible pump and its cable held by the rig, ready to be lowered into the borehole.",
    service: "water-pump-installation",
  },
  {
    id: "pump-install-crew",
    width: 1200,
    height: 1600,
    alt: "A crew in overalls guiding a pipe into a borehole behind a blue rig truck.",
    title: "Lowering the rising main",
    caption: "The crew guides pipework down the borehole, with cable and pipe lengths laid out beside them.",
    service: "water-pump-installation",
  },
  {
    id: "rig-yard",
    width: 960,
    height: 1280,
    alt: "A blue rig truck positioned over an open borehole chamber in a paved yard.",
    title: "Working in a paved yard",
    caption: "A rig set up over a borehole chamber in a paved yard, with the steel cover lifted aside.",
    service: "borehole-rehabilitation",
  },
  {
    id: "rig-car-park",
    width: 960,
    height: 1280,
    alt: "A rig mast raised over a borehole in a car park, with pipe lengths stacked on the ground.",
    title: "Pipework out of the hole",
    caption: "Pipe lengths laid out beside the borehole while the rig works over it.",
    service: "borehole-rehabilitation",
  },
  {
    id: "rig-town",
    width: 960,
    height: 1280,
    alt: "Four workers in overalls handling a pipe over a borehole beside a street of apartment blocks.",
    title: "A borehole in town",
    caption: "A crew at work on a borehole in a built-up street.",
    service: "borehole-rehabilitation",
  },
  {
    id: "solar-array-field",
    width: 960,
    height: 1280,
    alt: "A technician standing on a ladder under a raised solar array in a ploughed field, beside a control box on a post.",
    title: "Solar array on a farm",
    caption: "A raised solar array in a field, with the pump control box mounted on its frame.",
    service: "solar-water-pumping",
  },
  {
    id: "solar-array-savanna",
    width: 960,
    height: 1280,
    alt: "A solar array on a steel frame standing in dry grassland.",
    title: "Solar array in open country",
    caption: "A solar array on a steel frame, standing where there is no mains power nearby.",
    service: "solar-water-pumping",
  },
  {
    id: "solar-pump-house",
    width: 960,
    height: 1280,
    alt: "Solar panels mounted on a steel frame above a water tank that sits on a small stone pump house.",
    title: "Panels, tank and pump house",
    caption: "Solar panels above a storage tank, both carried on a stone pump house.",
    service: "solar-water-pumping",
  },
  {
    id: "solar-array-shed",
    width: 1200,
    height: 1020,
    alt: "A raised solar array on steel legs on red soil, with a control box under it and a small iron-sheet shed beside it.",
    title: "Array with its controls",
    caption: "A raised solar array with the control box mounted beneath it, beside a small shed.",
    service: "solar-water-pumping",
  },
  {
    id: "tank-tower",
    width: 540,
    height: 960,
    alt: "A black plastic water tank on a tall steel tower with a railed platform and ladder.",
    title: "Elevated tank tower",
    caption: "A plastic tank on a steel tower, with a railed platform and an access ladder.",
    service: "water-storage",
  },
  {
    id: "tank-tower-build",
    width: 540,
    height: 928,
    alt: "A steel tank tower with a timber-decked platform, before the tank has been placed, and a worker at its base.",
    title: "Tower before the tank",
    caption: "A steel tower with its platform decked, before the tank is lifted on.",
    service: "water-storage",
  },
  {
    id: "tank-building",
    width: 1200,
    height: 1600,
    alt: "A three-level concrete structure holding several large water tanks, with solar panels on its roof.",
    title: "Tanks on three levels",
    caption: "Tanks on three levels of a concrete structure, with solar panels on the roof.",
    service: "water-storage",
  },
  {
    id: "tank-building-wide",
    width: 1600,
    height: 1200,
    alt: "The tank structure seen from a distance at the end of a yard, next to a single-storey building.",
    title: "The tank structure in its setting",
    caption: "The same structure seen from the yard it serves.",
    service: "water-storage",
  },
  {
    id: "tank-building-side",
    width: 1200,
    height: 1600,
    alt: "The tank structure from the side, with ladders against it and workers on the upper levels.",
    title: "Work on the upper levels",
    caption: "Ladders up and work under way on the upper levels of the tank structure.",
    service: "water-storage",
  },
  {
    id: "rooftop-solar",
    width: 960,
    height: 1280,
    alt: "A row of solar panels fixed to a green corrugated-iron roof, with trees and houses beyond.",
    title: "Panels on a roof",
    caption: "Solar panels clamped to an iron-sheet roof.",
    service: "solar-power-systems",
  },
  {
    id: "inverter-batteries",
    width: 960,
    height: 1280,
    alt: "A wall-mounted inverter above two battery units, joined by trunking and two protection boxes.",
    title: "Inverter and batteries",
    caption: "An inverter above two wall-mounted batteries, with protection devices and cables in trunking.",
    service: "solar-power-systems",
  },
  {
    id: "solar-roof-frame",
    width: 960,
    height: 1280,
    alt: "Solar panels on a steel frame on the roof slab of a two-storey building, with a technician on the frame and a ladder up the front.",
    title: "Panels above a roof slab",
    caption: "Solar panels on a steel frame above the roof slab of a building, with a technician working on the frame.",
    service: "solar-power-systems",
  },
  {
    id: "solar-array-large",
    width: 960,
    height: 770,
    alt: "A long ground-mounted solar array on a braced steel frame in open grassland.",
    title: "A large ground array",
    caption: "A long solar array on a braced steel frame, built on open ground.",
    service: "solar-power-systems",
  },
  {
    id: "inverter-batteries-wall",
    width: 960,
    height: 1280,
    alt: "An inverter, a row of three switch and protection boxes, and two battery units on a grey wall.",
    title: "Battery bank on the wall",
    caption: "Two batteries below an inverter, with switching and protection between them.",
    service: "power-backup-energy-storage",
  },
  {
    id: "inverter-battery",
    width: 960,
    height: 1280,
    alt: "A small protection box, an inverter and one battery unit mounted in a column on a cream wall.",
    title: "A compact backup system",
    caption: "A single battery, an inverter and a protection box, mounted in a column.",
    service: "power-backup-energy-storage",
  },
  {
    id: "pump-controller",
    width: 1200,
    height: 1600,
    alt: "An open steel enclosure containing a pump drive with a display and an orange isolator switch.",
    title: "Inside a control box",
    caption: "A pump controller and an isolator switch inside a steel enclosure.",
    service: "electrical-engineering",
  },
];

export const clips: Clip[] = [
  {
    id: "borehole-first-water",
    title: "Water at a new borehole",
    caption: "Water flowing from the outlet of a borehole.",
    service: "borehole-drilling-construction",
    portrait: true,
  },
  {
    id: "rig-and-casing",
    title: "Rig and materials on site",
    caption: "A rig on site, with casing pipes and coils of pipe laid out ready.",
    service: "borehole-drilling-construction",
    portrait: true,
  },
  {
    id: "borehole-outflow",
    title: "Steady flow",
    caption: "A steady stream from a borehole outlet inside its concrete chamber.",
    service: "borehole-testing-inspection",
    portrait: false,
  },
  {
    id: "borehole-pumping",
    title: "Discharge during pumping",
    caption: "Water discharging from a borehole pipe during pumping.",
    service: "borehole-testing-inspection",
    portrait: true,
  },
];

export const photosForService = (slug: string) => photos.filter((p) => p.service === slug);
export const clipsForService = (slug: string) => clips.filter((c) => c.service === slug);

/** One photograph per kind of work, for the home page. */
export const featuredPhotoIds = [
  "submersible-pump",
  "tank-building",
  "solar-array-field",
  "borehole-flowing",
  "inverter-batteries-wall",
  "rooftop-solar",
  "rig-town",
  "tank-tower",
];
