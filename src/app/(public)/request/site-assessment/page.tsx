import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { EnquiryForm } from "@/features/enquiries/enquiry-form";
import { getDivisions, getServices } from "@/features/services/catalogue";

export const metadata: Metadata = { title: "Request a site assessment" };

export default async function Page() {
  const [divisions, services] = await Promise.all([getDivisions(), getServices()]);

  return (
    <Container className="py-10">
      <PageHeading title="Request a site assessment" lead="Tell us about the site and what you would like assessed." />
      <div className="mx-auto mt-8 max-w-2xl">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
          <EnquiryForm type="site_assessment" divisions={divisions} services={services} />
        </Suspense>
      </div>
    </Container>
  );
}
