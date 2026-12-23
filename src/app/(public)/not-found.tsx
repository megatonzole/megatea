import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";

export default function NotFound() {
  return (
    <Container className="py-16 text-center">
      <PageHeading title="Page not found" lead="The page you are looking for does not exist or has moved." />
      <ButtonLink href="/services" className="mt-8">
        View all services
      </ButtonLink>
    </Container>
  );
}
