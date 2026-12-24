// Explanations for the interactive engineering models. The wording follows the
// scope of each service in MEGATON_BUSINESS_PROFILE.md (sections 5.1, 5.4, 5.5,
// 5.9, 5.10 and 5.17) plus plain descriptions of what each component does.
// Nothing here states a price, a performance figure or a completed project.

export type SystemId =
  | "borehole"
  | "pumping"
  | "solar"
  | "treatment"
  | "storage"
  | "distribution"
  | "backup"
  | "heating"
  | "lighting"
  | "generator"
  | "electrical"
  | "smart";

/** The four shown in the home page tabs. */
export const featuredSystems: SystemId[] = ["borehole", "pumping", "solar", "treatment"];

export type SystemPart = {
  id: string;
  name: string;
  text: string;
  /** Slug of a service page that covers this part, when there is one. */
  service?: string;
};

export type EngineeringSystem = {
  id: SystemId;
  /** Short name for tabs. */
  label: string;
  title: string;
  intro: string;
  /** Slug of the main service page for this system. */
  service: string;
  parts: SystemPart[];
};

export const systems: EngineeringSystem[] = [
  {
    id: "borehole",
    label: "Borehole",
    title: "Inside a borehole",
    intro:
      "A borehole is built in stages from the surface down to the water-bearing layer. The drilling method and depth depend on site geology and water requirements.",
    service: "borehole-drilling-construction",
    parts: [
      { id: "wellhead", name: "Wellhead", text: "The borehole is completed and closed off at the surface, ready for a pump to be connected." },
      { id: "seal", name: "Sanitary seal", text: "The top of the borehole is sealed so that surface water cannot run down the outside of the casing." },
      { id: "casing", name: "Casing", text: "Casing lines the drilled hole and keeps it open through the ground above the water-bearing layer." },
      { id: "screen", name: "Screen", text: "A slotted section set in the water-bearing layer lets groundwater into the borehole." },
      { id: "gravel", name: "Gravel pack", text: "Gravel placed around the screen holds back fine material while water flows through." },
      {
        id: "aquifer",
        name: "Water-bearing layer",
        text: "Groundwater is held in layers of rock or sediment. A hydrogeological survey is used to locate them before drilling.",
        service: "hydrogeological-surveys",
      },
    ],
  },
  {
    id: "pumping",
    label: "Pumping",
    title: "How a pumping system fits together",
    intro:
      "A pumping system lifts water from the source to where it is stored or used. Pumps are sized for the site, then tested and commissioned.",
    service: "water-pump-installation",
    parts: [
      { id: "pump", name: "Submersible pump", text: "The pump sits below the water level in the borehole and pushes water up to the surface." },
      { id: "riser", name: "Rising main", text: "The pipe that carries water from the pump up the borehole and on to storage." },
      {
        id: "panel",
        name: "Control panel",
        text: "Starts, stops and protects the pump. It can include a variable frequency drive, pressure controls and dry-run protection.",
      },
      {
        id: "array",
        name: "Solar array",
        text: "Solar panels and a pump controller can power the pump, on their own or combined with grid or generator power.",
        service: "solar-water-pumping",
      },
      { id: "tank", name: "Storage tank", text: "Water is pumped to storage, so it is available when it is needed.", service: "water-storage" },
    ],
  },
  {
    id: "solar",
    label: "Solar power",
    title: "How a solar power system works",
    intro:
      "A solar photovoltaic system turns sunlight into electricity for a home, business or industrial site. Systems can be off-grid, grid-connected or hybrid, and are sized from a load assessment.",
    service: "solar-power-systems",
    parts: [
      { id: "array", name: "Solar panels", text: "Photovoltaic panels generate electricity from sunlight. Cleaning and maintenance keep them performing." },
      { id: "inverter", name: "Inverter", text: "Converts the electricity from the panels and batteries into the form that the building's circuits use." },
      {
        id: "battery",
        name: "Battery storage",
        text: "Stores energy for use at night or during a power cut.",
        service: "power-backup-energy-storage",
      },
      { id: "grid", name: "Grid connection", text: "A grid-connected or hybrid system works alongside mains power. An off-grid system runs without it." },
      { id: "loads", name: "Distribution board", text: "Supplies the building's circuits. A load assessment of what they draw decides the size of the system." },
    ],
  },
  {
    id: "treatment",
    label: "Water treatment",
    title: "Stages of water treatment",
    intro:
      "Treatment is built from stages, and not every system needs every stage. The selection depends on laboratory water analysis, the required flow and the intended use.",
    service: "water-treatment-purification",
    parts: [
      { id: "raw", name: "Raw water", text: "Water from a borehole, a surface source or the municipal supply is analysed in a laboratory before a system is chosen." },
      { id: "media", name: "Sediment and multimedia filtration", text: "Removes sand and suspended particles." },
      { id: "carbon", name: "Activated carbon filtration", text: "Improves taste and odour." },
      { id: "softener", name: "Water softening", text: "Reduces hardness and scale." },
      { id: "ro", name: "Reverse osmosis", text: "Removes dissolved salts. The reject water it produces requires appropriate handling." },
      { id: "uv", name: "UV disinfection", text: "Disinfects the water with ultraviolet light." },
      { id: "treated", name: "Treated water", text: "Drinking-water quality must be verified against applicable standards before use." },
    ],
  },
  {
    id: "storage",
    label: "Water storage",
    title: "How water storage is arranged",
    intro:
      "Storage keeps water available between pumping and use. Tanks, towers and reservoirs are subject to appropriate structural design.",
    service: "water-storage",
    parts: [
      { id: "tower", name: "Elevated tower", text: "A steel tower or stand raises a tank so that water flows out under gravity." },
      { id: "tank", name: "Storage tank", text: "Steel or plastic tanks hold water ready for use." },
      { id: "reservoir", name: "Ground reservoir", text: "Concrete reservoirs and underground tanks store larger volumes at ground level." },
      { id: "rain", name: "Rainwater harvesting", text: "Rain is collected from a roof and piped into storage." },
      { id: "level", name: "Automatic level control", text: "Switches pumping on and off as the water level in the tank falls and rises.", service: "smart-water-energy-systems" },
      { id: "pumphouse", name: "Pump house", text: "Houses and protects pumps and their controls.", service: "water-pump-installation" },
    ],
  },
  {
    id: "distribution",
    label: "Distribution",
    title: "How water reaches the point of use",
    intro: "A distribution network carries water from storage to homes, businesses and community water points.",
    service: "water-distribution-plumbing",
    parts: [
      { id: "source", name: "Storage", text: "Water enters the network from storage.", service: "water-storage" },
      { id: "pipeline", name: "Pipelines", text: "HDPE and PVC pipelines carry water through the network. Leaks are detected and repaired." },
      { id: "meter", name: "Water meter", text: "Measures the water supplied through a connection." },
      { id: "connection", name: "Building connection", text: "Domestic connections and commercial water-supply plumbing bring water into a building." },
      { id: "kiosk", name: "Community water kiosk", text: "A shared point where a community collects water." },
      { id: "trough", name: "Livestock watering point", text: "A supply point for watering livestock." },
    ],
  },
  {
    id: "backup",
    label: "Power backup",
    title: "How a power backup system works",
    intro: "A backup system keeps a home, business or industrial site running when mains power fails.",
    service: "power-backup-energy-storage",
    parts: [
      { id: "battery", name: "Battery bank", text: "Lithium or lead-acid batteries store the energy. Batteries are serviced and replaced over time." },
      { id: "bms", name: "Battery management system", text: "Monitors and protects the batteries." },
      { id: "inverter", name: "Hybrid inverter", text: "Charges the batteries and supplies power from them when it is needed." },
      { id: "switch", name: "Automatic power switching", text: "Moves the supply between mains and backup without anyone having to do it by hand." },
      { id: "ups", name: "Uninterruptible power supply", text: "Keeps sensitive equipment running through the changeover." },
      { id: "mains", name: "Mains supply", text: "The normal source of power while it is available." },
    ],
  },
  {
    id: "heating",
    label: "Solar water heating",
    title: "How solar water heating works",
    intro: "A solar water heater uses the sun to heat water for a home, a business or an institution. Systems can be pressurized or non-pressurized.",
    service: "solar-water-heating",
    parts: [
      { id: "collector", name: "Collector", text: "Flat-plate or evacuated tube collectors absorb heat from the sun." },
      { id: "tank", name: "Hot water tank", text: "Stores the heated water until it is used." },
      { id: "cold", name: "Cold water feed", text: "Brings cold water into the system to be heated." },
      { id: "hot", name: "Hot water outlet", text: "Carries hot water to where it is used in the building." },
    ],
  },
  {
    id: "lighting",
    label: "Solar lighting",
    title: "Inside a solar light",
    intro: "Solar lights are used for streets, security, floodlighting, gardens and perimeters, and for commercial and community lighting projects.",
    service: "solar-lighting",
    parts: [
      { id: "panel", name: "Solar panel", text: "Generates electricity during the day." },
      { id: "battery", name: "Battery", text: "Stores that energy so the light can run at night." },
      { id: "lamp", name: "Lamp", text: "Lights the street, compound or perimeter after dark." },
      { id: "pole", name: "Pole", text: "Carries the panel and lamp at the height the area needs." },
    ],
  },
  {
    id: "generator",
    label: "Generators",
    title: "How standby generator power works",
    intro: "A standby generator supplies power when the mains fails. Generators are sized for the site, installed and maintained.",
    service: "generators",
    parts: [
      { id: "genset", name: "Generator", text: "A diesel or petrol generator produces standby power." },
      { id: "ats", name: "Automatic transfer switch", text: "Detects a mains failure and transfers the supply to the generator, then back again." },
      { id: "mains", name: "Mains supply", text: "The normal source of power while it is available." },
      { id: "solar", name: "Solar hybrid", text: "A generator can be integrated with solar power in a hybrid system.", service: "solar-power-systems" },
      { id: "building", name: "Building supply", text: "The transfer switch feeds the building from whichever source is in use." },
    ],
  },
  {
    id: "electrical",
    label: "Electrical",
    title: "Parts of an electrical installation",
    intro: "Electrical installations for domestic, commercial and industrial sites, subject to licensing and competence.",
    service: "electrical-engineering",
    parts: [
      { id: "panel", name: "Control panel", text: "Electrical control panels switch and protect the circuits and equipment they supply." },
      { id: "wiring", name: "Wiring", text: "Installation wiring carries power from the panel to where it is used." },
      { id: "motor", name: "Motor", text: "Motors are installed and connected to their controls." },
      { id: "earthing", name: "Earthing", text: "Connects the installation to the ground for safety." },
      { id: "lightning", name: "Lightning and surge protection", text: "Protects the building and its equipment from lightning and power surges." },
    ],
  },
  {
    id: "smart",
    label: "Smart monitoring",
    title: "How smart monitoring fits together",
    intro: "Proposed smart water and energy monitoring. The capabilities shown here are planned and require verification before they are offered.",
    service: "smart-water-energy-systems",
    parts: [
      { id: "level", name: "Tank level sensor", text: "Reports how much water is in a tank." },
      { id: "controller", name: "Automated pump switching", text: "Switches a pump from tank levels, with dry-run protection and remote supervision." },
      { id: "meter", name: "Smart meter", text: "Reads consumption automatically." },
      { id: "energy", name: "Energy monitoring", text: "Tracks solar generation and energy consumption." },
      { id: "alerts", name: "Alerts", text: "Sends SMS or mobile alerts, for example for a pipeline fault." },
    ],
  },
];

export function getSystem(id: SystemId): EngineeringSystem {
  const system = systems.find((s) => s.id === id);
  if (!system) throw new Error(`Unknown system ${id}`);
  return system;
}

/** Which model, if any, appears on a service page. */
export const systemForService: Record<string, SystemId> = {
  "borehole-drilling-construction": "borehole",
  "hydrogeological-surveys": "borehole",
  "borehole-testing-inspection": "borehole",
  "borehole-rehabilitation": "borehole",
  "water-pump-installation": "pumping",
  "solar-water-pumping": "pumping",
  "equipment-supply": "pumping",
  "solar-power-systems": "solar",
  "water-treatment-purification": "treatment",
  "water-storage": "storage",
  "water-distribution-plumbing": "distribution",
  "power-backup-energy-storage": "backup",
  "solar-water-heating": "heating",
  "solar-lighting": "lighting",
  generators: "generator",
  "electrical-engineering": "electrical",
  "smart-water-energy-systems": "smart",
};
