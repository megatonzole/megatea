import Link from "next/link";
import { ForwardIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getContent } from "@/features/content/content";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { headingText } from "@/lib/heading";

// Customer-facing stages of the delivery lifecycle (business profile section 8).
const steps = [
  { title: "Enquiry", text: "We capture your requirements, location and intended use." },
  { title: "Site assessment", text: "We assess the site and identify technical and regulatory constraints." },
  { title: "Design and quotation", text: "We prepare the design, equipment sizing, scope and an itemized quotation." },
  { title: "Installation", text: "Qualified personnel carry out the work with safety and quality controls." },
  { title: "Testing and handover", text: "We test, commission, document results and hand over operating instructions." },
  { title: "Support", text: "We track service history and respond to faults and support requests." },
];

export default async function HomePage() {
  const [content, divisions, services] = await Promise.all([getContent(), getDivisions(), getServices()]);
  const countIn = (slug: string) => services.filter((s) => s.division === slug).length;

  return (
    <>
      <Container className="py-12 text-center sm:py-16">
        <h1 className="mx-auto max-w-4xl text-4xl text-balance sm:text-5xl">
          {headingText(content["home.heading"])}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-pretty">
          {content["home.lead"]}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/request/quotation">
            Request a quotation <ForwardIcon size={20} aria-hidden />
          </ButtonLink>
          <ButtonLink href="/request/site-assessment" variant="secondary">
            Request a site assessment
          </ButtonLink>
        </div>
      </Container>

      <Container>
        <section aria-labelledby="divisions">
          <h2 id="divisions" className="text-2xl sm:text-3xl">Engineering services</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((division) => (
              <li key={division.slug} className="min-w-0">
                <Link
                  href={`/services/${division.slug}`}
                  className="flex h-full items-start justify-between gap-3 rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 transition-colors duration-200 hover:border-primary hover:border-t-primary"
                >
                  <span className="min-w-0">
                    <span className="block font-heading text-xl font-bold">{headingText(division.title)}</span>
                    <span className="mt-1 block text-text-muted">{division.summary}</span>
                    <span className="mt-3 block text-sm font-bold text-primary tabular-nums">
                      {countIn(division.slug)} services
                    </span>
                  </span>
                  <ForwardIcon size={24} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                </Link>
              </li>
            ))}
            <li className="min-w-0">
              <Link
                href="/services"
                className="flex h-full items-center justify-between gap-3 rounded-card bg-navy p-5 text-white transition-colors duration-200 hover:bg-wave-deep"
              >
                <span className="font-heading text-xl font-bold">View all services</span>
                <ForwardIcon size={24} aria-hidden className="shrink-0 text-lime" />
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="approach" className="mt-16">
          <h2 id="approach" className="text-2xl sm:text-3xl">How we work</h2>
          <p className="mt-2 max-w-2xl text-text-muted">
            From initial assessment and system design through installation, commissioning and ongoing technical support.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-card bg-aqua-50 p-5">
                <span aria-hidden className="font-heading text-2xl font-bold text-primary tabular-nums">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-bold">{step.title}</span>
                  <span className="mt-1 block text-text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </>
  );
}
