import {
  BusinessIcon,
  ChecklistIcon,
  DeveloperIcon,
  EducationIcon,
  FarmIcon,
  GovernmentIcon,
  HandoverIcon,
  HealthIcon,
  HomeownerIcon,
  HospitalityIcon,
  IndustryIcon,
  NgoIcon,
  PersonnelIcon,
  PowerIcon,
  ReligiousIcon,
  SafetyIcon,
  SolarIcon,
  TechnicalServicesIcon,
  TestingIcon,
  WaterBoreholeIcon,
  WaterInfrastructureIcon,
} from "@/components/icons";

// Everything on this page comes from MEGATON_BUSINESS_PROFILE.md. Nothing here
// states project counts, years of experience, coverage, licences or prices:
// the profile forbids those until the owner verifies them.

export const divisionIcons: Record<string, typeof WaterBoreholeIcon> = {
  "water-borehole": WaterBoreholeIcon,
  "solar-renewable": SolarIcon,
  "power-electrical": PowerIcon,
  "water-infrastructure": WaterInfrastructureIcon,
  "technical-services": TechnicalServicesIcon,
};

/** Business profile section 2: what the offering spans. */
export const offeringStages = [
  "Assessment",
  "Design",
  "Equipment supply",
  "Installation",
  "Commissioning",
  "Maintenance",
  "Technical support",
];

/** Business profile section 7: customer segments and relevant solutions. */
export const sectors = [
  { name: "Homeowners", solutions: "Boreholes, pumps, tanks, water treatment, solar and backup", icon: HomeownerIcon },
  { name: "Farms and livestock enterprises", solutions: "Boreholes, farm water supply, solar pumping and power", icon: FarmIcon },
  { name: "Property developers and contractors", solutions: "Water networks, storage and electrical infrastructure", icon: DeveloperIcon },
  { name: "Commercial businesses", solutions: "Solar, backup, pumping and maintenance", icon: BusinessIcon },
  { name: "Manufacturing and industry", solutions: "Industrial pumps, process-water treatment, power and controls", icon: IndustryIcon },
  { name: "Schools and universities", solutions: "Water supply, treatment, solar, lighting and backup", icon: EducationIcon },
  { name: "Hospitals and clinics", solutions: "Water supply, treatment, backup and reliable electrical systems", icon: HealthIcon },
  { name: "Hotels and hospitality", solutions: "Water supply, treatment, hot water, solar and backup", icon: HospitalityIcon },
  { name: "County governments and water companies", solutions: "Community boreholes, pumping, distribution and monitoring", icon: GovernmentIcon },
  { name: "NGOs and development agencies", solutions: "Community water and energy projects", icon: NgoIcon },
  { name: "Religious institutions", solutions: "Water supply, solar and storage", icon: ReligiousIcon },
];

/** Customer-facing stages of the delivery lifecycle (business profile section 8). */
export const steps = [
  { title: "Enquiry", text: "We capture your requirements, location and intended use." },
  { title: "Site assessment", text: "We assess the site and identify technical and regulatory constraints." },
  { title: "Design and quotation", text: "We prepare the design, equipment sizing, scope and an itemized quotation." },
  { title: "Installation", text: "Qualified personnel carry out the work with safety and quality controls." },
  { title: "Testing and handover", text: "We test, commission, document results and hand over operating instructions." },
  { title: "Support", text: "We track service history and respond to faults and support requests." },
];

/** Business profile section 10: safety and quality practice. */
export const safeguards = [
  { title: "Site risk assessments", text: "Risks are assessed on site before work starts.", icon: SafetyIcon },
  { title: "Competent personnel", text: "Work is carried out by competent people with appropriate protective equipment.", icon: PersonnelIcon },
  { title: "Controlled work", text: "Electrical isolation, safe lifting, and drilling and excavation controls.", icon: ChecklistIcon },
  { title: "Water resource protection", text: "Water sources are protected during drilling and construction.", icon: WaterBoreholeIcon },
  { title: "Testing records", text: "Results are recorded and systems are commissioned against checklists.", icon: TestingIcon },
  { title: "Handover documents", text: "You receive operating instructions and handover documents.", icon: HandoverIcon },
];

/** Business profile section 9: what a quotation is based on and states. */
export const quotationBasis = ["Actual site conditions", "Quantities", "Equipment specifications", "Transport", "Labour", "Applicable taxes"];
export const quotationStates = ["Inclusions", "Exclusions", "Validity", "Payment terms", "Assumptions"];

/** Business profile section 3. */
export const values = [
  "Integrity",
  "Safety",
  "Engineering excellence",
  "Reliability",
  "Sustainability",
  "Customer service",
  "Accountability",
  "Continuous improvement",
];
