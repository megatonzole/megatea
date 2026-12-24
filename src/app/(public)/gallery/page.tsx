import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { collections } from "@/features/gallery/collections";
import { GalleryBrowser } from "@/features/gallery/gallery-browser";
import { photos } from "@/features/photos/photos";
import { CallToAction } from "@/features/sections/sections";
import { getDivisions } from "@/features/services/catalogue";
import { headingText } from "@/lib/heading";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore borehole, pumping, water storage, treatment, solar and power work, one activity at a time.",
};

function count(photoCount: number, clipCount: number) {
  const parts = [`${photoCount} ${photoCount === 1 ? "photograph" : "photographs"}`];
  if (clipCount > 0) parts.push(`${clipCount} ${clipCount === 1 ? "clip" : "clips"}`);
  return parts.join(" · ");
}

export default async function GalleryPage() {
  const divisions = await getDivisions();
  const used = divisions.filter((d) => collections.some((c) => c.division === d.slug));
  const categories = used.map((d) => ({ slug: d.slug, label: headingText(d.label), title: headingText(d.title), summary: d.summary }));
  const cards = used.flatMap((division) =>
    collections
      .filter((c) => c.division === division.slug)
      .map((c) => {
        const cover = photos.find((p) => p.id === c.photos[0]);
        return {
          slug: c.slug,
          division: c.division,
          divisionLabel: headingText(division.label),
          title: c.title,
          summary: c.summary,
          cover: c.photos[0],
          coverAlt: cover?.alt ?? "",
          count: count(c.photos.length, c.clips.length),
        };
      }),
  );

  return (
    <Container className="py-10">
      <PageHeading title="Gallery" lead="Explore our engineering work in the field. Open any card for the photographs and how the work is done." />
      <div className="mt-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
          <GalleryBrowser cards={cards} categories={categories} />
        </Suspense>
      </div>
      <div className="mt-14">
        <CallToAction />
      </div>
    </Container>
  );
}
