import type { Metadata } from "next";
import Link from "next/link";
import { ForwardIcon } from "@/components/icons";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { ClipList } from "@/features/photos/clip-list";
import { PhotoGrid } from "@/features/photos/photo-grid";
import { clips, photos } from "@/features/photos/photos";
import { CallToAction } from "@/features/sections/sections";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs and short clips of borehole, pumping, water storage, solar and power work.",
};

export default async function GalleryPage() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);
  const links = Object.fromEntries(services.map((s) => [s.slug, { title: headingText(s.title), href: servicePath(s) }]));

  const groups = divisions
    .map((division) => {
      const slugs = services.filter((s) => s.division === division.slug).map((s) => s.slug);
      return {
        division,
        photos: photos.filter((p) => slugs.includes(p.service)),
        clips: clips.filter((c) => slugs.includes(c.service)),
      };
    })
    .filter((group) => group.photos.length > 0);

  return (
    <Container className="py-10">
      <PageHeading
        title="Gallery"
        lead="Photographs and short clips from site. Select any photograph to see it larger and to open the service it shows."
      />

      <nav aria-label="Gallery sections" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {groups.map(({ division, photos: list }) => (
            <li key={division.slug}>
              <a href={`#${division.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-control bg-surface px-4 font-bold shadow-[0_4px_14px_rgb(11_38_59/0.08)] hover:text-primary">
                {headingText(division.label)} <span className="text-text-muted tabular-nums">{list.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map(({ division, photos: list, clips: films }) => (
        <section key={division.slug} id={division.slug} aria-labelledby={`${division.slug}-title`} className="mt-14 scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id={`${division.slug}-title`} className="text-3xl text-balance sm:text-4xl">{headingText(division.title)}</h2>
            <Link href={`/services/${division.slug}`} className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline">
              See these services <ForwardIcon size={18} aria-hidden />
            </Link>
          </div>
          <div className="mt-6">
            <PhotoGrid photos={list} links={links} />
          </div>
          {films.length > 0 ? (
            <div className="mt-6">
              <h3 className="mb-4 text-2xl">On film</h3>
              <ClipList clips={films} />
            </div>
          ) : null}
        </section>
      ))}

      <div className="mt-14">
        <CallToAction />
      </div>
    </Container>
  );
}
