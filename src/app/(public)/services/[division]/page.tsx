import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { divisions, getDivision, servicesIn } from "@/features/services/catalogue";
import { DivisionTabs } from "@/features/services/division-tabs";
import { ServiceBrowser } from "@/features/services/service-browser";

export function generateStaticParams() {
  return divisions.map((division) => ({ division: division.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[division]">): Promise<Metadata> {
  const division = getDivision((await params).division);
  return division ? { title: division.title, description: division.summary } : {};
}

export default async function DivisionPage({ params }: PageProps<"/services/[division]">) {
  const division = getDivision((await params).division);
  if (!division) notFound();

  return (
    <Container className="py-10">
      <PageHeading title={division.title} lead={division.summary} />
      <div className="mt-8">
        <DivisionTabs current={division.slug} />
      </div>
      <div className="mt-6">
        <ServiceBrowser services={servicesIn(division.slug)} />
      </div>
    </Container>
  );
}
