import Link from "next/link";
import {
  CheckIcon,
  ForwardIcon,
  MissionIcon,
  PhoneIcon,
  VisionIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getContent } from "@/features/content/content";
import {
  divisionIcons,
  sectors,
  values,
} from "@/features/home/content";
import { ServiceCarousel } from "@/features/home/service-carousel";
import { Tilt } from "@/features/home/tilt";
import { PhotoGrid } from "@/features/photos/photo-grid";
import { featuredPhotoIds, photos } from "@/features/photos/photos";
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

      <Container className="py-10">
        <OfferingStages />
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

      <Container className="py-14">
        <section aria-labelledby="on-site">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="on-site" className={sectionTitle}>On site</h2>
            <Link href="/gallery" className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
              See the full gallery <ForwardIcon size={18} aria-hidden />
            </Link>
          </div>
          <p className={sectionLead}>
            Boreholes, pumps, storage, solar and power. Select a photograph to see it larger and to open the service it
            shows.
          </p>
          <div className="mt-8">
            <PhotoGrid
              photos={featuredPhotoIds.flatMap((id) => photos.filter((p) => p.id === id))}
              links={serviceLinks}
              columns="grid-cols-2 lg:grid-cols-4"
            />
          </div>
        </section>
      </Container>

      <Container className="py-14">
        <SectorsGrid />
      </Container>

      <ProcessBand />

      <Container className="space-y-14 py-14">
        <Safeguards />
        <QuotationPanel />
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

      <Container className="py-14">
        <CallToAction />
      </Container>
    </>
  );
}
