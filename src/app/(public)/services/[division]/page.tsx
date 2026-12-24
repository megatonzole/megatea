import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { SystemExplorer } from "@/features/models/system-explorer";
import { getSystem, type SystemId } from "@/features/models/systems";
import { CallToAction, ProcessBand, QuotationPanel, Safeguards, SectorsGrid } from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";

// The model that best introduces each division.
const divisionSystem: Record<string, SystemId> = {
  "water-borehole": "borehole",
  "solar-renewable": "solar",
  "power-electrical": "backup",
  "water-infrastructure": "treatment",
  "technical-services": "smart",
};
import { DivisionTabs } from "@/features/services/division-tabs";
import { ServiceBrowser } from "@/features/services/service-browser";

// These pages wait for their data so that an unknown address returns a real 404.
export const instant = false;

export async function generateStaticParams() {
  return (await getDivisions()).map((division) => ({ division: division.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[division]">): Promise<Metadata> {
  const slug = (await params).division;
  const division = (await getDivisions()).find((d) => d.slug === slug);
  return division ? { title: division.title, description: division.summary } : {};
}

export default async function DivisionPage({ params }: PageProps<"/services/[division]">) {
  const slug = (await params).division;
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);
  const division = divisions.find((d) => d.slug === slug);
  if (!division) notFound();

  const systemId = divisionSystem[division.slug];
  const links = Object.fromEntries(services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]));

  return (
    <>
    <Container className="py-10">
      <PageHeading title={division.title} lead={division.summary} />
      <div className="mt-8">
        <DivisionTabs divisions={divisions} current={division.slug} />
      </div>
      <div className="mt-6">
        <ServiceBrowser services={services.filter((s) => s.division === division.slug)} />
      </div>

      {systemId ? (
        <section aria-label="Interactive model" className="mt-14">
          <SystemExplorer system={getSystem(systemId)} links={links} />
        </section>
      ) : null}
    </Container>

    <div className="mt-14">
      <ProcessBand />
    </div>

    <Container className="space-y-14 py-14">
      <SectorsGrid title="Who we work with" />
      <Safeguards />
      <QuotationPanel />
      <CallToAction />
    </Container>
    </>
  );
}
