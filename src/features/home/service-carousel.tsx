"use client";

import Link from "next/link";
import { ForwardIcon } from "@/components/icons";
import { CardRail, railItem } from "@/components/ui/card-rail";
import { type Service, servicePath } from "@/features/services/paths";
import { headingText } from "@/lib/heading";

/** Every service in one horizontal collection (see CardRail for how it is browsed). */
export function ServiceCarousel({
  services,
  divisionLabels,
}: {
  services: Service[];
  divisionLabels: Record<string, string>;
}) {
  return (
    <CardRail label="All services">
      {services.map((service) => (
        <li key={service.slug} className={railItem}>
          <Link
            href={servicePath(service)}
            draggable={false}
            className="flex h-full min-h-56 flex-col justify-between rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 shadow-[0_10px_30px_rgb(11_38_59/0.14)] transition-colors duration-200 hover:border-primary hover:border-t-primary"
          >
            <span>
              <span className="block text-sm font-bold text-primary">{divisionLabels[service.division]}</span>
              <span className="mt-1 block font-heading text-xl font-bold text-pretty">{headingText(service.title)}</span>
              <span className="mt-2 block text-text-muted">{service.summary}</span>
            </span>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-primary">
              View service <ForwardIcon size={20} aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </CardRail>
  );
}
