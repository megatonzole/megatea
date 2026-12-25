import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { collections } from "@/features/gallery/collections";
import { CategoryRail } from "@/components/ui/category-rail";
import { photos } from "@/features/photos/photos";
import { CallToAction } from "@/features/sections/sections";
import { getDivisions } from "@/features/services/catalogue";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore the engineering processes behind reliable water and energy systems: boreholes, pumping, storage, treatment, solar and power.",
};

export default async function GalleryPage() {
  const divisions = await getDivisions();
  const used = divisions.filter((d) => collections.some((c) => c.division === d.slug));
  const categories = used.map((d) => ({ slug: d.slug, label: d.label }));
  const cards = used.flatMap((division) =>
    collections
      .filter((c) => c.division === division.slug)
      .map((c) => {
        const cover = photos.find((p) => p.id === c.photos[0]);
        return {
          slug: c.slug,
          href: `/gallery/${c.slug}`,
          category: c.division,
          categoryLabel: division.label,
          title: c.title,
          summary: c.summary,
          image: { id: c.photos[0], alt: cover?.alt ?? "" },
        };
      }),
  );

  return (
    <Container className="py-10">
      <PageHeading title="Gallery" lead="Explore the engineering processes behind reliable water and energy systems." />
      <div className="mt-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
          <CategoryRail path="/gallery" name="gallery" allLabel="All work" cards={cards} categories={categories} />
        </Suspense>
      </div>
      <div className="mt-14">
        <CallToAction />
      </div>
    </Container>
  );
}
