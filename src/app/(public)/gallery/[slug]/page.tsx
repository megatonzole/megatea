import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackIcon, CheckIcon, ForwardIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { collections, getCollection } from "@/features/gallery/collections";
import { ClipList } from "@/features/photos/clip-list";
import { PhotoGrid } from "@/features/photos/photo-grid";
import { clips, photos } from "@/features/photos/photos";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";

export const instant = false;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const collection = getCollection((await params).slug);
  return collection ? { title: collection.title, description: collection.summary } : { title: "Gallery" };
}

export default async function CollectionPage({ params }: PageProps<"/gallery/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);
  const division = divisions.find((d) => d.slug === collection.division);
  const shots = collection.photos.flatMap((id) => photos.filter((p) => p.id === id));
  const films = collection.clips.flatMap((id) => clips.filter((c) => c.id === id));
  const related = collection.services.flatMap((s) => services.filter((service) => service.slug === s));
  const main = related[0];
  const others = collections.filter((c) => c.division === collection.division && c.slug !== collection.slug);
  const back = `/gallery?category=${collection.division}&item=${collection.slug}`;

  return (
    <Container className="py-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-1 font-bold">
          <li>
            <Link href="/gallery" className="inline-flex min-h-11 items-center hover:text-primary">Gallery</Link>
          </li>
          {division ? (
            <li className="flex items-center gap-1">
              <ForwardIcon size={18} aria-hidden className="text-text-muted" />
              <Link href={back} className="inline-flex min-h-11 items-center hover:text-primary">{division.label}</Link>
            </li>
          ) : null}
          <li className="flex items-center gap-1 text-text-muted" aria-current="page">
            <ForwardIcon size={18} aria-hidden />
            {collection.title}
          </li>
        </ol>
      </nav>

      <header className="mt-2 max-w-4xl">
        <h1 className="text-3xl text-balance sm:text-4xl lg:text-5xl">{collection.title}</h1>
        <p className="mt-3 text-lg text-pretty">{collection.summary}</p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="min-w-0">
          <section aria-labelledby="photographs">
            <h2 id="photographs" className="sr-only">Photographs</h2>
            <PhotoGrid photos={shots} columns={shots.length === 1 ? "max-w-md" : "sm:grid-cols-2 xl:grid-cols-3"} />
          </section>
          {films.length > 0 ? (
            <section aria-labelledby="film" className="mt-8">
              <h2 id="film" className="text-2xl">On film</h2>
              <div className="mt-4">
                <ClipList clips={films} />
              </div>
            </section>
          ) : null}
        </div>

        <div className="space-y-6 lg:sticky lg:top-28">
          <section aria-labelledby="about" className="rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
            <h2 id="about" className="text-2xl">About this work</h2>
            {collection.description.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-pretty">{paragraph}</p>
            ))}
          </section>

          {main ? (
            <section aria-labelledby="enquire" className="rounded-card bg-navy p-6 text-white">
              <h2 id="enquire" className="text-2xl text-white">Need this at your site?</h2>
              <p className="mt-2 text-white/85">Tell us what you need and where. Quotations are prepared from actual site conditions.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink href={`/request/quotation?service=${main.slug}`} variant="secondary">
                  Request a quotation <ForwardIcon size={20} aria-hidden />
                </ButtonLink>
                <ButtonLink href={`/request/site-assessment?service=${main.slug}`} variant="secondary">
                  Request a site assessment
                </ButtonLink>
              </div>
            </section>
          ) : null}
        </div>
      </div>

      <section aria-labelledby="how" className="mt-14">
        <h2 id="how" className="text-3xl text-balance sm:text-4xl">How the work is carried out</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {collection.steps.map((step, index) => (
            <li key={step.title} className="rounded-card border-t-4 border-lime bg-surface p-5 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
              <span aria-hidden className="font-heading text-4xl font-bold text-primary tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-body text-lg font-bold">{step.title}</h3>
              <p className="mt-1 text-text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="equipment" className="rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
          <h2 id="equipment" className="text-2xl">Equipment and technology</h2>
          <ul className="mt-4 space-y-2">
            {collection.equipment.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon size={20} aria-hidden className="mt-1 shrink-0 text-primary" /> {item}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="benefits" className="rounded-card bg-surface p-6 shadow-[0_6px_20px_rgb(11_38_59/0.08)]">
          <h2 id="benefits" className="text-2xl">Purpose and benefits</h2>
          <ul className="mt-4 space-y-2">
            {collection.benefits.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon size={20} aria-hidden className="mt-1 shrink-0 text-primary" /> {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="services" className="mt-14">
        <h2 id="services" className="text-3xl text-balance sm:text-4xl">Related engineering services</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((service) => (
            <li key={service.slug} className="min-w-0">
              <Link
                href={servicePath(service)}
                className="flex h-full items-start justify-between gap-3 rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 transition-colors duration-200 hover:border-primary hover:border-t-primary"
              >
                <span className="min-w-0">
                  <span className="block text-lg font-bold text-pretty">{headingText(service.title)}</span>
                  <span className="mt-1 block text-text-muted">{service.summary}</span>
                </span>
                <ForwardIcon size={24} aria-hidden className="mt-0.5 shrink-0 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {others.length > 0 ? (
        <section aria-labelledby="more" className="mt-14">
          <h2 id="more" className="text-2xl">More in {division ? headingText(division.label).toLowerCase() : "the gallery"}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/gallery/${other.slug}`} className="inline-flex min-h-11 items-center gap-1 rounded-control bg-surface px-4 font-bold shadow-[0_4px_14px_rgb(11_38_59/0.08)] hover:text-primary">
                  {other.title} <ForwardIcon size={18} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-10">
        <Link href={back} className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
          <BackIcon size={20} aria-hidden /> Back to the gallery
        </Link>
      </div>
    </Container>
  );
}
