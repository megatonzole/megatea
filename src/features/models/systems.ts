// Explanations for the interactive engineering models. The wording follows the
// scope of each service in MEGATON_BUSINESS_PROFILE.md (sections 5.1, 5.4, 5.5,
// 5.9, 5.10 and 5.17) plus plain descriptions of what each component does.
// Nothing here states a price, a performance figure or a completed project.

export type SystemId = "borehole" | "pumping" | "solar" | "treatment";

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
];

export function getSystem(id: SystemId): EngineeringSystem {
  const system = systems.find((s) => s.id === id);
  if (!system) throw new Error(`Unknown system ${id}`);
  return system;
}

/** Which model, if any, appears on a service page. */
export const systemForService: Record<string, SystemId> = {
  "borehole-drilling-construction": "borehole",
  "water-pump-installation": "pumping",
  "solar-water-pumping": "pumping",
  "solar-power-systems": "solar",
  "water-treatment-purification": "treatment",
};
