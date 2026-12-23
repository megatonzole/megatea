// The service catalogue: the only place service content is written.
// Every statement comes from MEGATON_BUSINESS_PROFILE.md section 5. Do not add
// services, claims, prices or the excluded areas (irrigation, swimming pools,
// wastewater and sanitation). Service management moves this into the database
// in phase 2; until then this file is the single source.

export type Division = {
  slug: string;
  /** Short label for navigation and filters. */
  label: string;
  /** Page title. */
  title: string;
  summary: string;
};

export type Service = {
  /** Stable catalogue ID from the business profile. Not a ranking. */
  id: string;
  slug: string;
  division: Division["slug"];
  title: string;
  summary: string;
  overview?: string;
  scope: string[];
  suitableFor?: string[];
  note?: string;
};

export const divisions: Division[] = [
  {
    slug: "water-borehole",
    label: "Water & borehole",
    title: "Water & borehole solutions",
    summary: "Surveys, drilling, testing, pumping and rehabilitation.",
  },
  {
    slug: "solar-renewable",
    label: "Solar & renewable",
    title: "Solar & renewable energy",
    summary: "Solar power, solar pumping, heating and lighting.",
  },
  {
    slug: "power-electrical",
    label: "Power & electrical",
    title: "Power & electrical solutions",
    summary: "Energy storage, backup, generators and electrical installations.",
  },
  {
    slug: "water-infrastructure",
    label: "Water infrastructure",
    title: "Water infrastructure",
    summary: "Storage, treatment, distribution and water-supply plumbing.",
  },
  {
    slug: "technical-services",
    label: "Technical services",
    title: "Engineering & technical services",
    summary: "Equipment, consultancy, automation and maintenance.",
  },
];

export const services: Service[] = [
  {
    id: "5.1",
    slug: "borehole-drilling-construction",
    division: "water-borehole",
    title: "Borehole drilling & construction",
    summary: "Borehole construction for homes, institutions, farms, businesses and communities.",
    overview: "Drilling method and borehole depth depend on site geology and water requirements.",
    scope: [
      "Rotary and down-the-hole (DTH) drilling",
      "Casing and screen installation",
      "Gravel packing",
      "Sanitary sealing",
      "Borehole development",
      "Wellhead completion",
    ],
    suitableFor: ["Homes", "Institutions", "Farms", "Businesses", "Communities"],
  },
  {
    id: "5.2",
    slug: "hydrogeological-surveys",
    division: "water-borehole",
    title: "Hydrogeological surveys & consultancy",
    summary: "Groundwater exploration using hydrogeological and geophysical investigations.",
    scope: [
      "Aquifer assessment",
      "Borehole siting",
      "Feasibility studies",
      "Hydrogeological reports",
      "Coordination of environmental assessments and permit applications with qualified professionals",
    ],
  },
  {
    id: "5.3",
    slug: "borehole-testing-inspection",
    division: "water-borehole",
    title: "Borehole testing & inspection",
    summary: "Test pumping and inspection to establish borehole yield, recovery and condition.",
    overview: "Results guide pump sizing and treatment selection.",
    scope: [
      "Test pumping to establish borehole yield and recovery",
      "Measurement of static and pumping water levels",
      "Borehole camera inspection",
      "Water sampling",
      "Laboratory water quality analysis",
    ],
  },
  {
    id: "5.4",
    slug: "water-pump-installation",
    division: "water-borehole",
    title: "Water pump supply & installation",
    summary: "Supply, sizing and installation of water pumps, with testing and commissioning.",
    scope: [
      "Submersible, surface, centrifugal, booster and pressure pumps",
      "Diesel, petrol and solar pumps",
      "Motors and control panels",
      "Variable frequency drives (VFDs) and pressure controls",
      "Dry-run protection",
      "Testing and commissioning",
    ],
  },
  {
    id: "5.6",
    slug: "borehole-rehabilitation",
    division: "water-borehole",
    title: "Borehole rehabilitation & maintenance",
    summary: "Cleaning, repair and maintenance to restore and sustain borehole yield.",
    scope: [
      "Cleaning, flushing and desilting",
      "Yield restoration",
      "Pump retrieval and recovery of stuck equipment",
      "Casing repairs",
      "Pump replacement",
      "Electrical diagnosis",
      "Breakdown response",
      "Preventive maintenance contracts",
    ],
  },
  {
    id: "5.5",
    slug: "solar-water-pumping",
    division: "solar-renewable",
    title: "Solar water pumping",
    summary: "Borehole solarization and solar-powered surface or submersible pumping.",
    scope: [
      "Solar PV arrays",
      "Pump controllers",
      "Hybrid grid or generator integration",
      "Conversion of existing electric pumps",
      "Automated pumping",
      "Farm water supply",
    ],
  },
  {
    id: "5.9",
    slug: "solar-power-systems",
    division: "solar-renewable",
    title: "Solar power systems",
    summary: "Solar photovoltaic (PV) systems for homes, businesses and industry.",
    scope: [
      "Off-grid, grid-connected and hybrid installations",
      "Authorized mini-grids",
      "Load assessment and system sizing",
      "System upgrades",
      "Panel cleaning and maintenance",
      "Performance assessment",
    ],
    suitableFor: ["Homes", "Businesses", "Industry"],
  },
  {
    id: "5.11",
    slug: "solar-water-heating",
    division: "solar-renewable",
    title: "Solar water heating",
    summary: "Domestic and commercial solar water heating.",
    scope: [
      "Pressurized and non-pressurized systems",
      "Flat-plate collectors",
      "Evacuated tube collectors",
      "Institutional hot water installations",
      "Repairs",
    ],
  },
  {
    id: "5.12",
    slug: "solar-lighting",
    division: "solar-renewable",
    title: "Solar lighting solutions",
    summary: "Solar lighting for streets, security, gardens, perimeters and community spaces.",
    scope: [
      "Street lighting",
      "Security and flood lighting",
      "Garden and perimeter lighting",
      "Commercial outdoor lighting",
      "Community lighting projects",
    ],
  },
  {
    id: "5.10",
    slug: "power-backup-energy-storage",
    division: "power-electrical",
    title: "Power backup & energy storage",
    summary: "Backup power for residential, commercial and industrial sites.",
    scope: [
      "Lithium and lead-acid battery banks",
      "Hybrid inverters",
      "Uninterruptible power supplies (UPS)",
      "Battery management systems (BMS)",
      "Automatic power switching",
      "Battery replacement and servicing",
    ],
    suitableFor: ["Residential", "Commercial", "Industrial"],
  },
  {
    id: "5.13",
    slug: "generators",
    division: "power-electrical",
    title: "Generators & alternative power",
    summary: "Generator supply, sizing, installation and maintenance for standby power.",
    scope: [
      "Diesel and petrol standby generators",
      "Automatic transfer switches (ATS)",
      "Repairs",
      "Integrated solar-generator hybrid systems",
    ],
  },
  {
    id: "5.14",
    slug: "electrical-engineering",
    division: "power-electrical",
    title: "Electrical engineering services",
    summary: "Domestic, commercial and industrial electrical installations.",
    scope: [
      "Electrical installations and wiring",
      "Electrical control panels",
      "Motor installations",
      "Earthing",
      "Lightning and surge protection",
      "Fault finding",
      "Energy audits",
    ],
    note: "Electrical work is subject to applicable licensing requirements.",
  },
  {
    id: "5.7",
    slug: "water-storage",
    division: "water-infrastructure",
    title: "Water storage & infrastructure",
    summary: "Design and installation of water storage.",
    scope: [
      "Elevated steel water towers",
      "Steel or plastic tanks",
      "Concrete reservoirs",
      "Underground tanks",
      "Stands and foundations",
      "Pump houses",
      "Rainwater harvesting",
      "Automatic level controls",
    ],
    note: "Storage structures are subject to appropriate structural design.",
  },
  {
    id: "5.8",
    slug: "water-distribution-plumbing",
    division: "water-infrastructure",
    title: "Water distribution & plumbing",
    summary: "Water supply and distribution networks, from pipelines to connections.",
    scope: [
      "HDPE and PVC pipelines",
      "Domestic connections",
      "Commercial water-supply plumbing",
      "Pressure management",
      "Water meters",
      "Leak detection and repair",
      "Community water kiosks",
      "Livestock watering points",
    ],
  },
  {
    id: "5.17",
    slug: "water-treatment-purification",
    division: "water-infrastructure",
    title: "Water treatment & purification",
    summary: "Water treatment systems for borehole, surface-source and municipal supply water.",
    overview:
      "Design, supply, installation, commissioning and servicing. System selection depends on laboratory water analysis, required flow and intended use.",
    scope: [
      "Sediment and multimedia filtration (sand and suspended particles)",
      "Activated carbon filtration (taste and odour)",
      "Iron and manganese removal",
      "Water softening (hardness and scale)",
      "Defluoridation (excess fluoride)",
      "Reverse osmosis (RO) and desalination (dissolved salts)",
      "Ultrafiltration",
      "UV disinfection",
      "Chlorine dosing",
    ],
    note: "Drinking-water quality must be verified against applicable standards before use. Treatment residuals and RO reject water require appropriate handling.",
  },
  {
    id: "5.15",
    slug: "smart-water-energy-systems",
    division: "technical-services",
    title: "Smart water & energy systems",
    summary: "Monitoring and automation for water and energy systems.",
    scope: [
      "Remote pump supervision",
      "Smart meters and automatic meter reading",
      "Tank level sensors",
      "Automated pump switching",
      "Dry-run protection",
      "Pipeline fault alerts",
      "Solar generation and energy consumption monitoring",
      "SMS and mobile alerts",
      "Internet of Things (IoT) integration",
    ],
    note: "Available monitoring features are confirmed for each project.",
  },
  {
    id: "5.16",
    slug: "equipment-supply",
    division: "technical-services",
    title: "Equipment supply & distribution",
    summary: "Supply of water, solar, power and electrical equipment and spares.",
    scope: [
      "Pumps and motors",
      "Solar panels, inverters, batteries and charge controllers",
      "Tanks, pipes and fittings",
      "Water meters",
      "Generators",
      "Control panels and electrical accessories",
      "Water treatment equipment",
      "Spares",
    ],
    note: "Availability, brands and warranty terms are confirmed at quotation.",
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function servicesIn(divisionSlug: string): Service[] {
  return services.filter((s) => s.division === divisionSlug);
}

export function servicePath(service: Service): string {
  return `/services/${service.division}/${service.slug}`;
}
