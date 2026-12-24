import type { Metadata } from "next";
import { ForwardIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { getContent } from "@/features/content/content";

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

const customers = [
  "Homeowners",
  "Farms and livestock enterprises",
  "Property developers and contractors",
  "Commercial businesses",
  "Manufacturing and industry",
  "Schools and universities",
  "Hospitals and clinics",
  "Hotels and hospitality",
  "County governments and water companies",
  "NGOs and development agencies",
  "Religious institutions",
];

export default async function AboutPage() {
  const content = await getContent();

  return (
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

      <section aria-labelledby="customers" className="mt-12">
        <h2 id="customers" className="text-2xl">Who we work with</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {customers.map((customer) => (
            <li key={customer} className="border-b border-wave-light/40 py-2">
              {customer}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 text-center">
        <ButtonLink href="/request/quotation">
          Request a quotation <ForwardIcon size={20} aria-hidden />
        </ButtonLink>
      </div>
    </Container>
  );
}
