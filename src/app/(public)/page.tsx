import Link from "next/link";
import {
  CheckIcon,
  ForwardIcon,
  MissionIcon,
  PhoneIcon,
  QuotationIcon,
  VisionIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getContent } from "@/features/content/content";
import {
  divisionIcons,
  offeringStages,
  quotationBasis,
  quotationStates,
  safeguards,
  sectors,
  steps,
  values,
} from "@/features/home/content";
import { ServiceCarousel } from "@/features/home/service-carousel";
import { Tilt } from "@/features/home/tilt";
import { SystemsShowcase } from "@/features/models/systems-showcase";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { company } from "@/lib/company";
import { headingText } from "@/lib/heading";

const wavePath =
  "M0 40 C 150 0 300 80 450 40 S 750 0 900 40 S 1200 80 1200 40 C 1350 0 1500 80 1650 40 S 1950 0 2100 40 S 2400 80 2400 40 V 120 H 0 Z";

function Waves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 overflow-hidden">
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className="wave-drift-slow absolute bottom-0 h-full w-[200%] fill-wave-light/50">
        <path d={wavePath} />
      </svg>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className="wave-drift absolute bottom-0 h-16 w-[200%] fill-aqua-100">
        <path d={wavePath} />
      </svg>
    </div>
  );
}

const sectionTitle = "text-3xl text-balance sm:text-4xl";
const sectionLead = "mt-3 max-w-2xl text-lg text-text-muted text-pretty";

export default async function HomePage() {
  const [content, divisions, services] = await Promise.all([getContent(), getDivisions(), getServices()]);
  const inDivision = (slug: string) => services.filter((s) => s.division === slug);
  const divisionLabels = Object.fromEntries(divisions.map((d) => [d.slug, d.label]));
  const serviceLinks = Object.fromEntries(
    services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]),
  );

  const facts = [
    { value: divisions.length, label: "engineering divisions", tilt: { "--tile-rx": "8deg", "--tile-ry": "-14deg" } },
    { value: services.length, label: "specialist services", tilt: { "--tile-rx": "4deg", "--tile-ry": "-8deg" } },
    { value: sectors.length, label: "customer sectors", tilt: { "--tile-rx": "-4deg", "--tile-ry": "-12deg" } },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pb-28 pt-14 text-white sm:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="font-bold text-lime">{company.name}</p>
            <h1 className="mt-3 text-4xl text-balance text-white sm:text-6xl">{headingText(content["home.heading"])}</h1>
            <p className="mt-5 max-w-xl text-lg text-pretty text-white/90">{content["home.lead"]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/request/quotation" className="hover:bg-lime hover:text-navy">
                Request a quotation <ForwardIcon size={20} aria-hidden />
              </ButtonLink>
              <ButtonLink href="/request/site-assessment" variant="secondary">
                Request a site assessment
              </ButtonLink>
            </div>
            <a href={company.phoneHref} className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-white underline-offset-4 hover:underline">
              <PhoneIcon size={20} aria-hidden className="text-lime" />
              Or call <span className="tabular-nums">{company.phoneDisplay}</span>
            </a>
          </div>

          <ul className="scene-3d grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-5 lg:pl-10">
            {facts.map((fact, index) => (
              <li
                key={fact.label}
                style={{ ...(fact.tilt as React.CSSProperties), animationDelay: `${index * -2.3}s` }}
                className={`tile-3d rounded-card border-l-4 border-lime bg-footer-navy p-4 shadow-[0_18px_40px_rgb(0_0_0/0.35)] lg:flex lg:items-center lg:gap-5 lg:p-6 ${
                  index === 1 ? "lg:ml-12" : index === 2 ? "lg:ml-4" : ""
                }`}
              >
                <span className="block font-heading text-4xl font-bold text-lime tabular-nums lg:text-6xl">{fact.value}</span>
                <span className="block text-sm font-bold lg:text-xl">{fact.label}</span>
              </li>
            ))}
          </ul>
        </Container>
        <Waves />
      </section>

      {/* What the offering spans */}
      <Container className="py-10">
        <p className="text-center font-bold text-text-muted">From first assessment to ongoing support</p>
        <ol className="mt-4 flex flex-wrap justify-center gap-2">
          {offeringStages.map((stage, index) => (
            <li key={stage} className="reveal flex items-center gap-2 rounded-control bg-surface px-4 py-2 font-bold shadow-[0_4px_14px_rgb(11_38_59/0.08)]">
              <span aria-hidden className="font-heading text-primary tabular-nums">{index + 1}</span>
              {stage}
            </li>
          ))}
        </ol>
      </Container>

      {/* Divisions */}
      <Container className="py-12">
        <section aria-labelledby="divisions">
          <h2 id="divisions" className={sectionTitle}>Five divisions, one integrated offering</h2>
          <p className={sectionLead}>
            Integrated water and energy engineering, organised into five divisions. Choose a division to see its
            services.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {divisions.map((division) => {
              const Icon = divisionIcons[division.slug];
              return (
                <li key={division.slug} className="reveal min-w-0">
                  <Tilt>
                    <article className="flex h-full flex-col rounded-card border border-border border-t-4 border-t-lime bg-surface p-6 shadow-[0_10px_30px_rgb(11_38_59/0.12)]">
                      {Icon ? (
                        <span className="inline-flex size-14 items-center justify-center rounded-card bg-navy text-lime">
                          <Icon size={30} aria-hidden />
                        </span>
                      ) : null}
                      <h3 className="mt-4 text-2xl">
                        <Link href={`/services/${division.slug}`} className="hover:text-primary">
                          {headingText(division.title)}
                        </Link>
                      </h3>
                      <p className="mt-1 text-text-muted">{division.summary}</p>
                      <ul className="mt-4 flex-1 space-y-1 border-t border-border pt-4">
                        {inDivision(division.slug).map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={servicePath(service)}
                              className="flex min-h-9 items-center gap-2 underline-offset-4 hover:text-primary hover:underline"
                            >
                              <CheckIcon size={16} aria-hidden className="shrink-0 text-primary" />
                              {headingText(service.title)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${division.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-1 font-bold text-primary">
                        Explore this division <ForwardIcon size={20} aria-hidden />
                      </Link>
                    </article>
                  </Tilt>
                </li>
              );
            })}
            <li className="reveal min-w-0">
              <Tilt>
                <Link
                  href="/services"
                  className="flex h-full min-h-48 flex-col justify-between rounded-card bg-navy p-6 text-white shadow-[0_10px_30px_rgb(11_38_59/0.25)] transition-colors duration-200 hover:bg-wave-deep"
                >
                  <span className="font-heading text-6xl font-bold text-lime tabular-nums">{services.length}</span>
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-heading text-2xl font-bold">View all services</span>
                    <ForwardIcon size={28} aria-hidden className="shrink-0 text-lime" />
                  </span>
                </Link>
              </Tilt>
            </li>
          </ul>
        </section>
      </Container>

      {/* Interactive engineering models */}
      <Container className="py-12">
        <section aria-labelledby="systems">
          <h2 id="systems" className={sectionTitle}>See how the systems work</h2>
          <p className={sectionLead}>
            Explore a borehole, a pumping system, a solar power system and a water treatment plant, part by part.
          </p>
          <div className="mt-8">
            <SystemsShowcase links={serviceLinks} />
          </div>
        </section>
      </Container>

      {/* Every service, swipeable */}
      <section aria-labelledby="every-service" className="overflow-hidden bg-aqua-50 py-14">
        <Container>
          <h2 id="every-service" className={sectionTitle}>Every service, at a glance</h2>
          <p className={sectionLead}>Swipe through the full catalogue, or use the arrows. Each service has its own page with the scope of work.</p>
          <div className="mt-4">
            <ServiceCarousel services={services} divisionLabels={divisionLabels} />
          </div>
        </Container>
      </section>

      {/* Sectors */}
      <Container className="py-14">
        <section aria-labelledby="sectors">
          <h2 id="sectors" className={sectionTitle}>Solutions for every kind of customer</h2>
          <p className={sectionLead}>
            Homes, businesses, institutions and communities need different systems. These are the solutions most
            relevant to each.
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
      </Container>

      {/* How we work */}
      <section aria-labelledby="approach" className="bg-navy py-16 text-white">
        <Container>
          <h2 id="approach" className={`${sectionTitle} text-white`}>How we work</h2>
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

      {/* Safety and quality */}
      <Container className="py-14">
        <section aria-labelledby="quality">
          <h2 id="quality" className={sectionTitle}>Safety and quality on every site</h2>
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

        {/* Quotations */}
        <section aria-labelledby="quotations" className="reveal mt-14 grid gap-8 rounded-card border border-border bg-surface p-6 shadow-[0_10px_30px_rgb(11_38_59/0.1)] sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <QuotationIcon size={36} aria-hidden className="text-primary" />
            <h2 id="quotations" className="mt-3 text-3xl text-balance">Quotations you can read</h2>
            <p className="mt-3 text-text-muted">
              Every site is different, so every quotation is prepared for the site it is for.
            </p>
            <ButtonLink href="/request/quotation" className="mt-6">
              Request a quotation <ForwardIcon size={20} aria-hidden />
            </ButtonLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-body text-lg font-bold">Based on</h3>
              <ul className="mt-2 space-y-2">
                {quotationBasis.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon size={18} aria-hidden className="shrink-0 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-body text-lg font-bold">Clearly states</h3>
              <ul className="mt-2 space-y-2">
                {quotationStates.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon size={18} aria-hidden className="shrink-0 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Container>

      {/* Vision, mission, values */}
      <section aria-labelledby="purpose" className="bg-aqua-50 py-14">
        <Container>
          <h2 id="purpose" className={sectionTitle}>What drives us</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="reveal rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
              <VisionIcon size={30} aria-hidden className="text-primary" />
              <h3 className="mt-3 text-2xl">Vision</h3>
              <p className="mt-2 text-lg">{content["about.vision"]}</p>
            </div>
            <div className="reveal rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
              <MissionIcon size={30} aria-hidden className="text-primary" />
              <h3 className="mt-3 text-2xl">Mission</h3>
              <p className="mt-2 text-lg">{content["about.mission"]}</p>
            </div>
          </div>
          <h3 className="mt-10 text-2xl">Our values</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {values.map((value) => (
              <li key={value} className="reveal rounded-control bg-navy px-4 py-2 font-bold text-white">
                {value}
              </li>
            ))}
          </ul>
          <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-1 font-bold text-primary">
            More about Megaton <ForwardIcon size={20} aria-hidden />
          </Link>
        </Container>
      </section>

      {/* Closing call to action */}
      <Container className="py-14">
        <section aria-labelledby="start" className="reveal rounded-card bg-navy p-8 text-center text-white shadow-[0_20px_50px_rgb(11_38_59/0.3)] sm:p-14">
          <h2 id="start" className="text-3xl text-balance text-white sm:text-5xl">Tell us about your site</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            Share your location and what you need. We will follow up to discuss the next step.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/request/quotation" variant="secondary">
              Request a quotation <ForwardIcon size={20} aria-hidden />
            </ButtonLink>
            <ButtonLink href="/request/site-assessment" variant="secondary">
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
      </Container>
    </>
  );
}
