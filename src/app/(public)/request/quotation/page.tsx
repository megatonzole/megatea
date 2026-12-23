import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { EnquiryForm } from "@/features/enquiries/enquiry-form";

export const metadata: Metadata = { title: "Request a quotation" };

export default function Page() {
  return (
    <Container className="py-10">
      <PageHeading title="Request a quotation" lead="Tell us what you need and where. Quotations are prepared from actual site conditions and requirements." />
      <div className="mx-auto mt-8 max-w-2xl">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface" />}>
          <EnquiryForm type="quotation" />
        </Suspense>
      </div>
    </Container>
  );
}
