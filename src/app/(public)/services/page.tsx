import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryRail } from "@/components/ui/category-rail";
import { photos } from "@/features/photos/photos";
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

export const metadata: Metadata = {
  title: "Engineering services",
  description: "Water and energy engineering services from Megaton Water & Energy Solutions Ltd.",
};

export default async function ServicesPage() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  const categories = divisions.map((d) => ({
    slug: d.slug,
    label: d.label,
    more: { href: `/services/${d.slug}`, label: `More about ${headingText(d.title).toLowerCase()}` },
  }));
  // In division order, so the row reads category by category.
  const cards = divisions.flatMap((division) =>
    services
      .filter((s) => s.division === division.slug)
      .map((s) => {
        const photo = photos.find((p) => p.service === s.slug);
        return {
          slug: s.slug,
          href: servicePath(s),
          category: s.division,
          categoryLabel: division.label,
          title: headingText(s.title),
          summary: s.summary,
          image: photo ? { id: photo.id, alt: photo.alt } : undefined,
          keywords: s.scope.join(" "),
        };
      }),
  );

  const links = Object.fromEntries(services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]));

  return (
    <>
    <Container className="py-10">
      <PageHeading title="Engineering services" lead="Water and energy engineering, from first assessment to ongoing support. Choose a service to see what it covers." />
      <div className="mt-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
          <CategoryRail path="/services" name="services" allLabel="All services" cards={cards} categories={categories} searchLabel="Find a service" />
        </Suspense>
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
