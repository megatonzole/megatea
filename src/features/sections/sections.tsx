import Link from "next/link";
import { CheckIcon, ForwardIcon, PhoneIcon, QuotationIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { offeringStages, quotationBasis, quotationStates, safeguards, sectors, steps } from "@/features/home/content";
import { Tilt } from "@/features/home/tilt";
import { company } from "@/lib/company";

// Sections shared by several pages. All wording comes from
// MEGATON_BUSINESS_PROFILE.md (see src/features/home/content.ts).

export const sectionTitle = "text-3xl text-balance sm:text-4xl";
export const sectionLead = "mt-3 max-w-2xl text-lg text-text-muted text-pretty";

/** Navy band with the six delivery steps. Full width: place it outside a Container. */
export function ProcessBand({ id = "approach", title = "How we work" }: { id?: string; title?: string }) {
  return (
    <section aria-labelledby={id} className="bg-navy py-16 text-white">
      <Container>
        <h2 id={id} className={`${sectionTitle} text-white`}>{title}</h2>
        <p className="mt-3 max-w-2xl text-lg text-white/85">
          From initial assessment and system design through installation, commissioning and ongoing technical support.
        </p>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="reveal rounded-card border-t-4 border-lime bg-footer-navy p-6">
              <span aria-hidden className="font-heading text-5xl font-bold text-lime tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl text-white">{step.title}</h3>
              <p className="mt-1 text-white/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Safeguards({ id = "quality" }: { id?: string }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={sectionTitle}>Safety and quality on every site</h2>
      <p className={sectionLead}>Sound engineering, responsible installation and records you can keep.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {safeguards.map((item) => (
          <li key={item.title} className="reveal flex gap-4 rounded-card bg-surface p-5 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-card bg-aqua-100 text-primary">
              <item.icon size={26} aria-hidden />
            </span>
            <span>
              <h3 className="font-body text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-text-muted">{item.text}</p>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function QuotationPanel({ id = "quotations", service }: { id?: string; service?: string }) {
  const href = service ? `/request/quotation?service=${service}` : "/request/quotation";
  return (
    <section
      aria-labelledby={id}
      className="reveal grid gap-8 rounded-card border border-border bg-surface p-6 shadow-[0_10px_30px_rgb(11_38_59/0.1)] sm:p-10 lg:grid-cols-[1fr_1.4fr]"
    >
      <div>
        <QuotationIcon size={36} aria-hidden className="text-primary" />
        <h2 id={id} className="mt-3 text-3xl text-balance">Quotations you can read</h2>
        <p className="mt-3 text-text-muted">Every site is different, so every quotation is prepared for the site it is for.</p>
        <ButtonLink href={href} className="mt-6">
          Request a quotation <ForwardIcon size={20} aria-hidden />
        </ButtonLink>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {[
          { title: "Based on", items: quotationBasis },
          { title: "Clearly states", items: quotationStates },
        ].map((group) => (
          <div key={group.title}>
            <h3 className="font-body text-lg font-bold">{group.title}</h3>
            <ul className="mt-2 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon size={18} aria-hidden className="shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SectorsGrid({ id = "sectors", title = "Solutions for every kind of customer" }: { id?: string; title?: string }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className={sectionTitle}>{title}</h2>
      <p className={sectionLead}>
        Homes, businesses, institutions and communities need different systems. These are the solutions most relevant
        to each.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sectors.map((sector) => (
          <li key={sector.name} className="reveal min-w-0">
            <Tilt>
              <div className="h-full rounded-card border border-border bg-surface p-5 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
                <sector.icon size={28} aria-hidden className="text-primary" />
                <h3 className="mt-3 font-body text-lg font-bold">{sector.name}</h3>
                <p className="mt-1 text-text-muted">{sector.solutions}</p>
              </div>
            </Tilt>
          </li>
        ))}
        <li className="reveal min-w-0">
          <Link
            href="/request/site-assessment"
            className="flex h-full min-h-36 flex-col justify-between rounded-card bg-primary p-5 text-on-primary transition-colors duration-200 hover:bg-navy"
          >
            <span className="font-heading text-xl font-bold">Not sure what your site needs?</span>
            <span className="inline-flex items-center gap-1 font-bold">
              Request a site assessment <ForwardIcon size={20} aria-hidden />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}

export function OfferingStages() {
  return (
    <div>
      <p className="text-center font-bold text-text-muted">From first assessment to ongoing support</p>
      <ol className="mt-4 flex flex-wrap justify-center gap-2">
        {offeringStages.map((stage, index) => (
          <li key={stage} className="reveal flex items-center gap-2 rounded-control bg-surface px-4 py-2 font-bold shadow-[0_4px_14px_rgb(11_38_59/0.08)]">
            <span aria-hidden className="font-heading text-primary tabular-nums">{index + 1}</span>
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CallToAction({ id = "start", service }: { id?: string; service?: string }) {
  const query = service ? `?service=${service}` : "";
  return (
    <section aria-labelledby={id} className="reveal rounded-card bg-navy p-8 text-center text-white shadow-[0_20px_50px_rgb(11_38_59/0.3)] sm:p-14">
      <h2 id={id} className="text-3xl text-balance text-white sm:text-5xl">Tell us about your site</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
        Share your location and what you need. We will follow up to discuss the next step.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={`/request/quotation${query}`} variant="secondary">
          Request a quotation <ForwardIcon size={20} aria-hidden />
        </ButtonLink>
        <ButtonLink href={`/request/site-assessment${query}`} variant="secondary">
          Request a site assessment
        </ButtonLink>
        <a
          href={company.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-control border-2 border-white px-5 font-bold text-white transition-colors duration-200 hover:bg-white hover:text-navy"
        >
          <PhoneIcon size={20} aria-hidden />
          Call <span className="tabular-nums">{company.phoneDisplay}</span>
        </a>
      </div>
    </section>
  );
}
