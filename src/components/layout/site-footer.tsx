import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getDivisions } from "@/features/services/catalogue";
import { company } from "@/lib/company";

// The horizontal water wave is the site's signature footer and appears on every page.
export async function SiteFooter() {
  const divisions = await getDivisions();
  return (
    <footer className="mt-16">
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden
        className="block h-12 w-full sm:h-16 lg:h-20"
      >
        <path
          className="fill-wave-light"
          d="M0 44 C180 8 360 8 560 34 C760 60 900 66 1100 40 C1260 20 1360 22 1440 34 V90 H0 Z"
        />
        <path
          className="fill-wave-deep"
          d="M0 62 C200 34 380 36 580 54 C780 72 940 76 1120 56 C1280 40 1370 42 1440 52 V90 H0 Z"
        />
        <path
          className="fill-footer-navy"
          d="M0 78 C220 60 420 62 620 72 C820 82 980 84 1160 72 C1300 64 1380 66 1440 72 V90 H0 Z"
        />
      </svg>

      <div className="bg-footer-navy text-white">
        <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xl font-bold">{company.name}</p>
            <p className="mt-3">
              <a href={company.phoneHref} className="inline-flex min-h-11 items-center font-bold tabular-nums underline-offset-4 hover:underline">
                Call {company.phoneDisplay}
              </a>
            </p>
          </div>

          <nav aria-label="Services">
            <p className="font-bold text-lime">Services</p>
            <ul className="mt-2">
              {divisions.map((division) => (
                <li key={division.slug}>
                  <Link href={`/services/${division.slug}`} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">
                    {division.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="font-bold text-lime">Company</p>
            <ul className="mt-2">
              <li>
                <Link href="/gallery" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Gallery</Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">About us</Link>
              </li>
              <li>
                <Link href="/request/quotation" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Request a quotation</Link>
              </li>
              <li>
                <Link href="/request/site-assessment" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Request a site assessment</Link>
              </li>
              <li>
                <Link href="/sign-in" className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Staff sign-in</Link>
              </li>
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
