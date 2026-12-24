import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { SystemsShowcase } from "@/features/models/systems-showcase";
import {
  CallToAction,
  OfferingStages,
  ProcessBand,
  QuotationPanel,
  Safeguards,
  SectorsGrid,
  sectionLead,
  sectionTitle,
} from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";
import { DivisionTabs } from "@/features/services/division-tabs";
import { ServiceBrowser } from "@/features/services/service-browser";

export const metadata: Metadata = {
  title: "Engineering services",
  description: "Water and energy engineering services from Megaton Water & Energy Solutions Ltd.",
};

export default async function ServicesPage() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  const links = Object.fromEntries(services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]));

  return (
    <>
    <Container className="py-10">
      <PageHeading title="Engineering services" lead="Find the right water or energy solution for your project." />
      <div className="mt-8">
        <DivisionTabs divisions={divisions} />
      </div>
      <div className="mt-6">
        <ServiceBrowser services={services} />
      </div>

      <div className="mt-14">
        <OfferingStages />
      </div>

      <section aria-labelledby="systems" className="mt-14">
        <h2 id="systems" className={sectionTitle}>See how the systems work</h2>
        <p className={sectionLead}>Explore a borehole, a pumping system, a solar power system and a water treatment plant, part by part.</p>
        <div className="mt-8">
          <SystemsShowcase links={links} />
        </div>
      </section>
    </Container>

    <div className="mt-14">
      <ProcessBand />
    </div>

    <Container className="space-y-14 py-14">
      <SectorsGrid />
      <Safeguards />
      <QuotationPanel />
      <CallToAction />
    </Container>
    </>
  );
}
