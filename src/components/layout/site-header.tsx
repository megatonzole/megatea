import Image from "next/image";
import Link from "next/link";
import { PhoneIcon } from "@/components/icons";
import { Container } from "@/components/ui/container";
import { company } from "@/lib/company";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-header shadow-[0_2px_12px_rgb(11_38_59/0.12)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-30 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Container className="flex min-h-18 items-center justify-between gap-3 py-2">
        <Link href="/" className="shrink-0" aria-label={`${company.name} home`}>
          {/* The owner's original logo file, unmodified. */}
          <Image
            src="/megaton-logo.svg"
            alt={company.name}
            width={864}
            height={166}
            priority
            unoptimized
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <div className="flex items-center gap-2 md:gap-8">
          <SiteNav />
          <a
            href={company.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-control bg-primary px-3 text-base font-bold text-on-primary transition-colors duration-200 hover:bg-navy sm:px-5"
          >
            <PhoneIcon size={20} aria-hidden />
            <span className="sr-only sm:not-sr-only">Call</span>
            <span className="tabular-nums max-[420px]:sr-only">{company.phoneDisplay}</span>
          </a>
        </div>
      </Container>
    </header>
  );
}
