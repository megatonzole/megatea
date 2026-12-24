import { cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";

// The service catalogue lives in the database (tables `divisions` and
// `services`) and is edited in the dashboard. These reads are cached and
// refreshed when an administrator saves a change.

export const CATALOGUE_TAG = "catalogue";

export type Division = {
  slug: string;
  /** Short label for navigation and filters. */
  label: string;
  /** Page title. */
  title: string;
  summary: string;
};

export type Service = {
  /** Stable catalogue ID from the business profile. Not a ranking. */
  id: string;
  slug: string;
  division: Division["slug"];
  title: string;
  summary: string;
  overview: string | null;
  scope: string[];
  suitableFor: string[];
  note: string | null;
};

export async function getDivisions(): Promise<Division[]> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const { data, error } = await publicClient()
    .from("divisions")
    .select("slug, label, title, summary")
    .order("sort_order");
  if (error) throw new Error(`Could not load divisions: ${error.message}`);
  return data;
}

/** Published services only, in catalogue order. */
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  const { data, error } = await publicClient()
    .from("services")
    .select("catalogue_id, slug, division_slug, title, summary, overview, scope, suitable_for, note")
    .order("sort_order");
  if (error) throw new Error(`Could not load services: ${error.message}`);
  return data.map((row) => ({
    id: row.catalogue_id,
    slug: row.slug,
    division: row.division_slug,
    title: row.title,
    summary: row.summary,
    overview: row.overview,
    scope: row.scope,
    suitableFor: row.suitable_for,
    note: row.note,
  }));
}

export { servicePath } from "./paths";
