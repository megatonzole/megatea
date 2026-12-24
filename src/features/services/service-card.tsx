import Link from "next/link";
import { ForwardIcon } from "@/components/icons";
import { type Service, servicePath } from "./paths";

// Text-led card: no photograph is shown until an approved, licensed one exists.
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={servicePath(service)}
      className="reveal group flex h-full min-w-0 items-start justify-between gap-3 rounded-card border border-border border-t-4 border-t-lime bg-surface p-5 transition-colors duration-200 hover:border-primary hover:border-t-primary"
    >
      <span className="min-w-0">
        <span className="block text-lg font-bold text-pretty">{service.title}</span>
        <span className="mt-1 block text-base text-text-muted">{service.summary}</span>
      </span>
      <ForwardIcon size={24} aria-hidden className="mt-0.5 shrink-0 text-primary" />
    </Link>
  );
}
