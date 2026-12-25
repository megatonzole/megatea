import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon, ForwardIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { SystemExplorer } from "@/features/models/system-explorer";
import { getSystem, systemForService } from "@/features/models/systems";
import { ClipList } from "@/features/photos/clip-list";
import { PhotoGrid } from "@/features/photos/photo-grid";
import { clipsForService, photosForService } from "@/features/photos/photos";
import { CallToAction, ProcessBand, QuotationPanel, Safeguards } from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { ServiceCard } from "@/features/services/service-card";
import { headingText } from "@/lib/heading";

type Props = PageProps<"/services/[division]/[service]">;

// These pages wait for their data so that an unknown address returns a real 404.
export const instant = false;

export async function generateStaticParams() {
  return (await getServices()).map((service) => ({ division: service.division, service: service.slug }));
}

async function resolve(params: Props["params"]) {
  const { division: divisionSlug, service: serviceSlug } = await params;
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);
  const service = services.find((s) => s.slug === serviceSlug);
  const division = divisions.find((d) => d.slug === divisionSlug);
  if (!service || !division || service.division !== division.slug) return null;
  const related = services.filter((s) => s.division === division.slug && s.slug !== service.slug);
  const links = Object.fromEntries(services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]));
  return { service, division, related, links };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await resolve(params);
  return found ? { title: found.service.title, description: found.service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const found = await resolve(params);
  if (!found) notFound();
  const { service, division, related, links } = found;
  const systemId = systemForService[service.slug];
  // A part never links to the page the visitor is already on.
  const { [service.slug]: _current, ...otherLinks } = links;
  void _current;

  const sitePhotos = photosForService(service.slug);
  const siteClips = clipsForService(service.slug);

  return (
    <>
    <Container className="py-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-1 font-bold">
          <li>
            <Link href="/services" className="inline-flex min-h-11 items-center hover:text-primary">Services</Link>
          </li>
          <li className="flex items-center gap-1">
            <ForwardIcon size={18} aria-hidden className="text-text-muted" />
            <Link href={`/services?category=${division.slug}&item=${service.slug}`} className="inline-flex min-h-11 items-center hover:text-primary">
              {division.label}
            </Link>
          </li>
          <li className="flex items-center gap-1 text-text-muted" aria-current="page">
            <ForwardIcon size={18} aria-hidden />
            {service.title}
          </li>
        </ol>
      </nav>

      <div className="mt-2">
        <PageHeading title={service.title} lead={service.summary} />
      </div>

      <div className="mt-10 grid gap-10 border-t border-wave-light/40 pt-8 lg:grid-cols-2">
        <section aria-labelledby="scope">
          <h2 id="scope" className="text-2xl">Scope of work</h2>
          {service.overview ? <p className="mt-3 text-lg text-pretty">{service.overview}</p> : null}
          <ul className="mt-4 space-y-2">
            {service.scope.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon size={20} aria-hidden className="mt-1 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {service.note ? (
            <p className="mt-6 border-l-4 border-lime pl-4 text-text-muted">{service.note}</p>
          ) : null}
        </section>

        <div>
          {service.suitableFor.length > 0 ? (
            <section aria-labelledby="suitable">
              <h2 id="suitable" className="text-2xl">Suitable for</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.suitableFor.map((item) => (
                  <li key={item} className="rounded-control bg-surface px-3 py-2 font-bold">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section
            aria-labelledby="next-step"
            className={`rounded-card bg-surface p-6 ${service.suitableFor.length > 0 ? "mt-8" : ""}`}
          >
            <h2 id="next-step" className="text-2xl">Discuss your project</h2>
            <p className="mt-2 text-text-muted">
              Tell us what you need and where. Quotations are prepared from actual site conditions and requirements.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={`/request/quotation?service=${service.slug}`}>
                Request a quotation <ForwardIcon size={20} aria-hidden />
              </ButtonLink>
              <ButtonLink href={`/request/site-assessment?service=${service.slug}`} variant="secondary">
                Request a site assessment
              </ButtonLink>
            </div>
          </section>
        </div>
      </div>

      {sitePhotos.length > 0 ? (
        <section aria-labelledby="on-site" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="on-site" className="text-3xl text-balance sm:text-4xl">On site</h2>
            <Link href="/gallery" className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
              See the full gallery <ForwardIcon size={18} aria-hidden />
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-lg text-text-muted">Select a photograph to see it larger.</p>
          <div className="mt-6">
            <PhotoGrid photos={sitePhotos} />
          </div>
          {siteClips.length > 0 ? (
            <div className="mt-6">
              <ClipList clips={siteClips} />
            </div>
          ) : null}
        </section>
      ) : (
        <section aria-labelledby="on-site" className="mt-14 rounded-card border border-dashed border-border bg-surface p-6">
          <h2 id="on-site" className="text-2xl">Photographs coming soon</h2>
          <p className="mt-2 text-text-muted">
            We are adding photographs of this work.{" "}
            <Link href="/gallery" className="font-bold text-primary underline-offset-4 hover:underline">
              See the gallery
            </Link>{" "}
            for our other work in the meantime.
          </p>
        </section>
      )}

      {systemId ? (
        <section aria-label="Interactive model" className="mt-14">
          <SystemExplorer system={getSystem(systemId)} links={otherLinks} />
        </section>
      ) : null}

    </Container>

    <div className="mt-14">
      <ProcessBand title="How this service is delivered" />
    </div>

    <Container className="space-y-14 py-14">
      <Safeguards />
      <QuotationPanel service={service.slug} />

      {related.length > 0 ? (
        <section aria-labelledby="related">
          <h2 id="related" className="text-2xl">More in {headingText(division.label.toLowerCase())}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="min-w-0">
                <ServiceCard service={item} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <CallToAction service={service.slug} />
    </Container>
    </>
  );
}
