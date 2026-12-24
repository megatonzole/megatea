import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { DivisionTabs } from "@/features/services/division-tabs";
import { ServiceBrowser } from "@/features/services/service-browser";

// These pages wait for their data so that an unknown address returns a real 404.
export const instant = false;

export async function generateStaticParams() {
  return (await getDivisions()).map((division) => ({ division: division.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[division]">): Promise<Metadata> {
  const slug = (await params).division;
  const division = (await getDivisions()).find((d) => d.slug === slug);
  return division ? { title: division.title, description: division.summary } : {};
}

export default async function DivisionPage({ params }: PageProps<"/services/[division]">) {
  const slug = (await params).division;
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);
  const division = divisions.find((d) => d.slug === slug);
  if (!division) notFound();

  return (
    <Container className="py-10">
      <PageHeading title={division.title} lead={division.summary} />
      <div className="mt-8">
        <DivisionTabs divisions={divisions} current={division.slug} />
      </div>
      <div className="mt-6">
        <ServiceBrowser services={services.filter((s) => s.division === division.slug)} />
      </div>
    </Container>
  );
}
