import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import Link from "next/link";
import { getContent } from "@/features/content/content";
import { divisionIcons } from "@/features/home/content";
import { CallToAction, OfferingStages, ProcessBand, QuotationPanel, Safeguards, SectorsGrid, sectionTitle } from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { headingText } from "@/lib/heading";

export const metadata: Metadata = {
  title: "About us",
  description: "About Megaton Water & Energy Solutions Ltd.",
};

// Values and customer segments from MEGATON_BUSINESS_PROFILE.md sections 3 and 7.
// The paragraphs, vision and mission are edited in the dashboard.
const values = [
  "Integrity",
  "Safety",
  "Engineering excellence",
  "Reliability",
  "Sustainability",
  "Customer service",
  "Accountability",
  "Continuous improvement",
];

export default async function AboutPage() {
  const [content, divisions, services] = await Promise.all([getContent(), getDivisions(), getServices()]);

  return (
    <>
    <Container className="py-10">
      <PageHeading title="About us" />

      <div className="mx-auto mt-8 max-w-3xl space-y-4 text-lg text-pretty">
        <p>{content["about.intro_1"]}</p>
        <p>{content["about.intro_2"]}</p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <section aria-labelledby="vision" className="rounded-card bg-surface p-6">
          <h2 id="vision" className="text-2xl">Vision</h2>
          <p className="mt-2">{content["about.vision"]}</p>
        </section>
        <section aria-labelledby="mission" className="rounded-card bg-surface p-6">
          <h2 id="mission" className="text-2xl">Mission</h2>
          <p className="mt-2">{content["about.mission"]}</p>
        </section>
      </div>

      <section aria-labelledby="values" className="mt-12">
        <h2 id="values" className="text-2xl">Values</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {values.map((value) => (
            <li key={value} className="rounded-control bg-surface px-3 py-2 font-bold">
              {value}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14">
        <OfferingStages />
      </div>

      <section aria-labelledby="divisions" className="mt-14">
        <h2 id="divisions" className={sectionTitle}>What we do</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => {
            const Icon = divisionIcons[division.slug];
            return (
              <li key={division.slug} className="reveal min-w-0">
                <Link
                  href={`/services/${division.slug}`}
                  className="flex h-full flex-col rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 transition-colors duration-200 hover:border-primary hover:border-t-primary"
                >
                  {Icon ? <Icon size={28} aria-hidden className="text-primary" /> : null}
                  <span className="mt-3 block font-heading text-xl font-bold">{headingText(division.title)}</span>
                  <span className="mt-1 block text-text-muted">{division.summary}</span>
                  <span className="mt-3 block text-sm font-bold text-primary tabular-nums">
                    {services.filter((s) => s.division === division.slug).length} services
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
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
