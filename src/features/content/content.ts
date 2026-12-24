import { cacheTag } from "next/cache";
import { publicClient } from "@/lib/supabase/public";

export const CONTENT_TAG = "content";

export type ContentKey =
  | "home.heading"
  | "home.lead"
  | "about.intro_1"
  | "about.intro_2"
  | "about.vision"
  | "about.mission";

/** Editable website wording, keyed by block. Managed in the dashboard. */
export async function getContent(): Promise<Record<ContentKey, string>> {
  "use cache";
  cacheTag(CONTENT_TAG);
  const { data, error } = await publicClient().from("site_content").select("key, value");
  if (error) throw new Error(`Could not load website content: ${error.message}`);
  return Object.fromEntries(data.map((row) => [row.key, row.value])) as Record<ContentKey, string>;
}
