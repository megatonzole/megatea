// Gallery collections: related photographs and clips grouped into one
// engineering activity, each with its own page at /gallery/[slug].
//
// Wording rules: describe what the photographs show and how this kind of work
// is generally carried out. No client, place, date, depth, yield, capacity or
// brand is claimed, because none has been supplied.

export type Collection = {
  slug: string;
  division: string;
  title: string;
  /** One or two lines for the card. */
  summary: string;
  /** Opening paragraphs on the detail page. */
  description: string[];
  /** How the work is carried out, in order. */
  steps: { title: string; text: string }[];
  equipment: string[];
  benefits: string[];
  /** Photo ids from features/photos; the first is the cover. */
  photos: string[];
  clips: string[];
  /** Related services; the first is the one an enquiry is about. */
  services: string[];
};

export const collections: Collection[] = [
  {
    slug: "borehole-head-works",
    division: "water-borehole",
    title: "Borehole head works",
    summary: "Completing the wellhead and securing the water outlet for dependable operation.",
    description: [
      "Once a borehole has been drilled and lined, the work moves to the surface: the head of the borehole is fitted and closed, and the outlet pipework is connected.",
      "These photographs show a crew at the head of a borehole, surrounded by the rock cuttings brought up during drilling, and water flowing from a finished outlet in open country. The clips show water arriving at the surface and a rig on site with casing pipes laid out ready.",
    ],
    steps: [
      { title: "Drill and line the hole", text: "The borehole is drilled, then lined with casing and screens so that it stays open and lets water in." },
      { title: "Develop the borehole", text: "The borehole is cleaned out until the water runs clear." },
      { title: "Fit the head", text: "The top of the casing is closed with a borehole head that carries the outlet pipe and keeps surface water and dirt out." },
      { title: "Connect the outlet", text: "Outlet pipework is fitted so that water can be led to storage or to the point of use." },
    ],
    equipment: ["Drilling rig", "Casing and screen pipes", "Borehole head and outlet pipework", "Hand tools for fitting and sealing"],
    benefits: [
      "A closed head protects the water in the borehole from contamination at the surface.",
      "A proper outlet makes it possible to connect storage, treatment and distribution.",
      "The borehole is left tidy, accessible and ready for the pump and controls.",
    ],
    photos: ["wellhead", "borehole-flowing"],
    clips: ["borehole-first-water", "rig-and-casing"],
    services: ["borehole-drilling-construction", "hydrogeological-surveys", "water-pump-installation"],
  },
  {
    slug: "water-discharge-observation",
    division: "water-borehole",
    title: "Water discharge and flow testing",
    summary: "Observing water discharge to assess borehole output and guide pump selection.",
    description: [
      "Pumping a borehole and observing the water it delivers is how its performance is understood. The flow at the outlet is watched, and the water level in the borehole is followed as pumping continues and after it stops.",
      "These photographs and clips show water discharging from borehole outlets: into a stone-lined chamber, into a concrete chamber, and into a bucket held under the pipe in open country.",
    ],
    steps: [
      { title: "Set up the pump", text: "A pump is set in the borehole with a discharge pipe at the surface." },
      { title: "Pump and observe", text: "The borehole is pumped while the flow at the outlet is observed and measured." },
      { title: "Follow the water level", text: "The static and pumping water levels are recorded, and the recovery of the level is followed once pumping stops." },
      { title: "Sample and report", text: "Where required, water samples are taken for laboratory analysis and the findings are reported." },
    ],
    equipment: ["Test pump and discharge pipework", "Flow measurement at the outlet", "Water level measurement", "Sample bottles for laboratory analysis"],
    benefits: [
      "Shows what the borehole can deliver, so the pump can be sized to suit it.",
      "Helps protect the pump from running dry.",
      "Gives the owner a record of yield, water levels and water quality.",
    ],
    photos: ["borehole-discharge", "borehole-bucket"],
    clips: ["borehole-outflow", "borehole-pumping"],
    services: ["borehole-testing-inspection", "water-pump-installation", "water-treatment-purification"],
  },
  {
    slug: "submersible-pump-installation",
    division: "water-borehole",
    title: "Submersible pump installation",
    summary: "Lowering and connecting the pump that delivers water from the borehole to the surface.",
    description: [
      "A submersible pump works under water, deep inside the borehole. It is lowered on its pipework together with its power cable, one length at a time, until it reaches its setting depth.",
      "These photographs show a submersible pump and its cable held by the rig above a borehole, and a crew guiding pipework down the hole with cable and pipe lengths laid out beside them.",
    ],
    steps: [
      { title: "Select the pump", text: "The pump is sized to the borehole and to the water the site needs." },
      { title: "Assemble at the surface", text: "The pump, motor and cable are assembled and checked before they go in." },
      { title: "Lower into the borehole", text: "The rig lowers the pump on its pipework, with the cable secured alongside." },
      { title: "Connect and commission", text: "The head, pipework, controls and protection are connected, then the pump is tested and commissioned." },
    ],
    equipment: ["Submersible pump and motor", "Rising main pipework", "Submersible power cable", "Service rig", "Pump controls and protection"],
    benefits: [
      "Water delivered from depth to the surface, to storage or straight to use.",
      "A pump matched to the borehole lasts longer and costs less to run.",
      "Controls and protection reduce the risk of damage from dry running and electrical faults.",
    ],
    photos: ["submersible-pump", "pump-install-crew"],
    clips: [],
    services: ["water-pump-installation", "solar-water-pumping", "electrical-engineering"],
  },
  {
    slug: "borehole-servicing-in-town",
    division: "water-borehole",
    title: "Borehole servicing",
    summary: "Inspecting and maintaining existing boreholes, including sites with limited access.",
    description: [
      "Many boreholes sit in tight places: a paved yard, a car park, the edge of a street. Servicing them means bringing a rig in, opening the chamber and lifting the pump and pipework out without disrupting the site more than necessary.",
      "These photographs show a rig set up over a borehole chamber in a paved yard, pipe lengths laid out in a car park while the rig works, and a crew handling pipework beside a street of apartment blocks.",
    ],
    steps: [
      { title: "Open the borehole", text: "The chamber cover is lifted and the rig is positioned over the borehole." },
      { title: "Lift the pump and pipework", text: "The pump is retrieved, with each pipe length laid out in order as it comes up." },
      { title: "Inspect and repair", text: "The pump, cable and pipework are checked. The borehole can be cleaned, flushed or desilted, and faulty parts repaired or replaced." },
      { title: "Reinstall and test", text: "Everything is lowered back, reconnected and tested before the chamber is closed." },
    ],
    equipment: ["Service rig", "Pipe handling tools", "Replacement pump, cable and pipework where needed", "Electrical test instruments"],
    benefits: [
      "Restores supply from a borehole that has slowed down or stopped.",
      "Finds the cause of a fault rather than only its symptom.",
      "Regular servicing extends the life of the pump and the borehole.",
    ],
    photos: ["rig-yard", "rig-car-park", "rig-town"],
    clips: [],
    services: ["borehole-rehabilitation", "borehole-testing-inspection", "water-pump-installation"],
  },
  {
    slug: "solar-pumping-arrays",
    division: "solar-renewable",
    title: "Solar pumping arrays",
    summary: "Installing solar-powered pumping systems to reduce reliance on grid electricity.",
    description: [
      "Where there is no mains power nearby, a solar array can run the pump. The panels are raised on a steel frame, and a controller beneath them drives the pump from the power the panels produce.",
      "These photographs show raised arrays in a ploughed field, in dry grassland and beside a small shed, each with its control box on the frame, and panels carried above a storage tank on a stone pump house. The clip shows water at a borehole outlet and then the array beside it.",
    ],
    steps: [
      { title: "Assess the site", text: "The water needed, the borehole and the sunlight available determine the size of the pump and array." },
      { title: "Build the frame", text: "A steel frame is set on foundations and the panels are fixed to it, facing the sun." },
      { title: "Fit the controller", text: "The pump controller and isolators are mounted and wired to the panels and the pump." },
      { title: "Commission", text: "The system is tested with the pump running and handed over." },
    ],
    equipment: ["Solar panels", "Steel mounting frame", "Solar pump controller", "Isolators and protection", "Pump and pipework"],
    benefits: [
      "Water pumped without a mains connection or fuel deliveries.",
      "Low running costs once the system is installed.",
      "Suits farms, livestock, institutions and community water supplies.",
    ],
    photos: ["solar-array-field", "solar-array-savanna", "solar-array-shed", "solar-pump-house"],
    clips: ["outlet-and-array"],
    services: ["solar-water-pumping", "water-pump-installation", "water-storage"],
  },
  {
    slug: "solar-power-installations",
    division: "solar-renewable",
    title: "Solar power installations",
    summary: "Mounting solar panels on roofs, frames and open ground to generate power on site.",
    description: [
      "Solar panels go wherever they get good sun and can be fixed securely: clamped to a roof, raised on a steel frame above a roof slab, or mounted on a frame on open ground.",
      "These photographs show panels on an iron-sheet roof, panels on a frame above the roof slab of a building with a technician at work, and a long ground-mounted array on a braced steel frame.",
    ],
    steps: [
      { title: "Survey and size", text: "The site's energy use and the space available determine the size of the system." },
      { title: "Fix the mounting", text: "Rails or a steel frame are fixed to the roof or set on foundations." },
      { title: "Mount and wire the panels", text: "The panels are clamped in place and wired together." },
      { title: "Connect and commission", text: "The array is connected to the inverter and protection, tested and handed over." },
    ],
    equipment: ["Solar panels", "Roof clamps and rails or a steel frame", "Inverter", "Cables, isolators and protection"],
    benefits: [
      "Electricity generated on site from the sun.",
      "Lower electricity bills and less reliance on the grid.",
      "Can be combined with batteries for power when the sun is down.",
    ],
    photos: ["rooftop-solar", "solar-roof-frame", "solar-array-large"],
    clips: [],
    services: ["solar-power-systems", "power-backup-energy-storage", "electrical-engineering"],
  },
  {
    slug: "inverter-and-battery-systems",
    division: "power-electrical",
    title: "Inverter and battery systems",
    summary: "Installing inverters and batteries that keep power on through outages.",
    description: [
      "An inverter and battery system stores energy and supplies it when it is needed: during a power cut, or after dark where the batteries are charged from solar.",
      "These photographs show three installations, each with an inverter, one or two wall-mounted batteries, and switching and protection devices between them, with the cables run in trunking.",
    ],
    steps: [
      { title: "Size the system", text: "The loads to be supported and the time they must run determine the inverter and battery sizes." },
      { title: "Mount the equipment", text: "The inverter, batteries and protection boxes are fixed to a suitable wall." },
      { title: "Wire and protect", text: "Cables are run in trunking, with isolators and protection on each circuit." },
      { title: "Configure and test", text: "The system is set up, tested through a changeover and handed over." },
    ],
    equipment: ["Hybrid inverter", "Battery units", "Battery management system", "Isolators, breakers and surge protection", "Cable trunking"],
    benefits: [
      "Power stays on through a mains failure.",
      "Solar energy can be stored for use at night.",
      "Protects sensitive equipment from interruptions.",
    ],
    photos: ["inverter-batteries-wall", "inverter-batteries", "inverter-battery"],
    clips: [],
    services: ["power-backup-energy-storage", "solar-power-systems", "electrical-engineering"],
  },
  {
    slug: "pump-control-panel",
    division: "power-electrical",
    title: "Pump control panel",
    summary: "Housing the controller and isolator that start, stop and protect a pump.",
    description: [
      "Every pump needs something to start it, stop it and protect it. The controller does that work, and an isolator lets the supply be switched off safely for maintenance.",
      "This photograph shows the inside of a steel enclosure with a pump controller, an isolator switch and the cables between them.",
    ],
    steps: [
      { title: "Choose the controls", text: "The controller is matched to the pump motor and to how the pump is powered." },
      { title: "Mount the enclosure", text: "A lockable enclosure is fixed where it is protected and can be reached." },
      { title: "Wire and earth", text: "The controller, isolator and cables are installed and the installation is earthed." },
      { title: "Set and test", text: "Protection settings are made and the pump is run to confirm that it starts, stops and trips correctly." },
    ],
    equipment: ["Pump controller", "Isolator switch", "Steel enclosure", "Power cables and earthing"],
    benefits: [
      "The pump is protected against electrical faults and dry running.",
      "The supply can be isolated safely for maintenance.",
      "Equipment is kept secure and out of the weather.",
    ],
    photos: ["pump-controller"],
    clips: [],
    services: ["electrical-engineering", "water-pump-installation", "solar-water-pumping"],
  },
  {
    slug: "elevated-tank-towers",
    division: "water-infrastructure",
    title: "Elevated tank towers",
    summary: "Building steel towers that raise storage tanks so water flows by gravity.",
    description: [
      "Raising a tank on a steel tower gives water the height it needs to flow to taps and buildings under gravity. The tower is built first, its platform is decked, and the tank is lifted on last.",
      "These photographs show a tower with its platform decked before the tank is placed, and a finished tower carrying a plastic tank, with a railed platform and an access ladder.",
    ],
    steps: [
      { title: "Design the structure", text: "The tower is designed for the weight of the full tank and the height required." },
      { title: "Cast the foundations", text: "Foundations are cast to carry the tower legs." },
      { title: "Erect the tower", text: "The steel frame is erected and braced, and the platform is decked and railed." },
      { title: "Place and connect the tank", text: "The tank is placed on the platform and connected to the inlet, outlet and overflow pipework." },
    ],
    equipment: ["Structural steel sections", "Platform decking and handrails", "Access ladder", "Storage tank", "Inlet, outlet and overflow pipework"],
    benefits: [
      "Water pressure from gravity, without a pump running every time a tap is opened.",
      "A reserve of water when pumping stops.",
      "Safe access for cleaning and inspection.",
    ],
    photos: ["tank-tower", "tank-tower-build"],
    clips: [],
    services: ["water-storage", "water-distribution-plumbing", "water-pump-installation"],
  },
  {
    slug: "multi-level-tank-structure",
    division: "water-infrastructure",
    title: "Multi-level tank structure",
    summary: "Stacking storage tanks on a purpose-built structure where ground space is limited.",
    description: [
      "Where a site needs a lot of stored water in a small footprint, tanks can be stacked on the floors of a purpose-built structure.",
      "These photographs show one such structure from three angles: several large tanks on three levels of a concrete frame, solar panels on its roof, and ladders up with work under way on the upper levels.",
    ],
    steps: [
      { title: "Design the structure", text: "The frame is designed for the combined weight of the full tanks on every level." },
      { title: "Build the frame", text: "The concrete structure is built level by level." },
      { title: "Place the tanks", text: "Tanks are lifted onto each level and positioned." },
      { title: "Connect the pipework", text: "Tanks are connected to the supply and to the outlets, with level controls where required." },
    ],
    equipment: ["Reinforced concrete structure", "Storage tanks", "Interconnecting pipework and valves", "Solar panels", "Level controls"],
    benefits: [
      "Large storage volume on a small piece of ground.",
      "Height gives gravity pressure to the buildings served.",
      "Several tanks allow one to be cleaned while the others stay in use.",
    ],
    photos: ["tank-building", "tank-building-wide", "tank-building-side"],
    clips: [],
    services: ["water-storage", "solar-water-pumping", "water-distribution-plumbing"],
  },
  {
    slug: "water-treatment-unit",
    division: "water-infrastructure",
    title: "Water treatment unit",
    summary: "Bringing filtration and controls together on one frame to treat water for its intended use.",
    description: [
      "A treatment unit brings the stages of water treatment together on one frame, so that it can be delivered, connected and put to work as a single piece of equipment.",
      "These photographs show a unit on a steel frame: two tall filter vessels with control valves, cartridge filter housings, and a stainless-steel cabinet with pressure gauges, indicator lamps and switches.",
    ],
    steps: [
      { title: "Test the water", text: "The raw water is analysed to find out what needs to be removed." },
      { title: "Select the treatment", text: "The treatment stages are chosen to suit the water and its intended use." },
      { title: "Install and connect", text: "The unit is positioned and connected to the raw water supply, the treated water line and power." },
      { title: "Commission and verify", text: "The unit is commissioned and the treated water is checked against the applicable standards before use." },
    ],
    equipment: ["Filter vessels with control valves", "Cartridge filter housings", "Control cabinet with pressure gauges", "Interconnecting pipework", "Steel frame"],
    benefits: [
      "Water treated to suit its intended use.",
      "A compact unit that is straightforward to install and service.",
      "Gauges and controls in one place for day-to-day operation.",
    ],
    photos: ["treatment-unit", "filter-vessels"],
    clips: [],
    services: ["water-treatment-purification", "borehole-testing-inspection", "water-storage"],
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
