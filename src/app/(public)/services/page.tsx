import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { getDivisions, getServices } from "@/features/services/catalogue";
import { DivisionTabs } from "@/features/services/division-tabs";
import { ServiceBrowser } from "@/features/services/service-browser";

export const metadata: Metadata = {
  title: "Engineering services",
  description: "Water and energy engineering services from Megaton Water & Energy Solutions Ltd.",
};

export default async function ServicesPage() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  return (
    <Container className="py-10">
      <PageHeading title="Engineering services" lead="Find the right water or energy solution for your project." />
      <div className="mt-8">
        <DivisionTabs divisions={divisions} />
      </div>
      <div className="mt-6">
        <ServiceBrowser services={services} />
      </div>
    </Container>
  );
}
