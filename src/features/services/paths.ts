// Types and helpers that are safe to import from client components
// (catalogue.ts reads the database and is server-only).
export type { Division, Service } from "./catalogue";

export function servicePath(service: { division: string; slug: string }): string {
  return `/services/${service.division}/${service.slug}`;
}
