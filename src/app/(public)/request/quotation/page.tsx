import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { EnquiryForm } from "@/features/enquiries/enquiry-form";
import { CheckIcon, PhoneIcon } from "@/components/icons";
import { quotationBasis, quotationStates, steps } from "@/features/home/content";
import { Safeguards, SectorsGrid } from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { company } from "@/lib/company";

export const metadata: Metadata = { title: "Request a quotation" };

export default async function Page() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  return (
    <Container className="py-10">
      <PageHeading title="Request a quotation" lead="Tell us what you need and where. Quotations are prepared from actual site conditions and requirements." />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div className="min-w-0">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
            <EnquiryForm type="quotation" divisions={divisions} services={services} />
          </Suspense>
        </div>
        <aside className="space-y-6">
          <section aria-labelledby="next" className="rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
            <h2 id="next" className="text-2xl">What happens next</h2>
            <ol className="mt-4 space-y-4">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-bold">{step.title}</span>
                    <span className="block text-text-muted">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="quote-basis" className="rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
            <h2 id="quote-basis" className="text-2xl">About our quotations</h2>
            <h3 className="mt-4 font-body font-bold">Based on</h3>
            <ul className="mt-2 space-y-1">
              {quotationBasis.map((item) => (
                <li key={item} className="flex items-center gap-2"><CheckIcon size={18} aria-hidden className="shrink-0 text-primary" /> {item}</li>
              ))}
            </ul>
            <h3 className="mt-4 font-body font-bold">Clearly states</h3>
            <ul className="mt-2 space-y-1">
              {quotationStates.map((item) => (
                <li key={item} className="flex items-center gap-2"><CheckIcon size={18} aria-hidden className="shrink-0 text-primary" /> {item}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="call" className="rounded-card bg-navy p-6 text-white">
            <h2 id="call" className="text-2xl text-white">Prefer to talk?</h2>
            <a href={company.phoneHref} className="mt-3 inline-flex min-h-11 items-center gap-2 font-heading text-2xl font-bold text-lime tabular-nums">
              <PhoneIcon size={24} aria-hidden /> {company.phoneDisplay}
            </a>
          </section>
        </aside>
      </div>

      <div className="mt-14 space-y-14">
        <Safeguards />
        <SectorsGrid title="Who we work with" />
      </div>
    </Container>
  );
}
