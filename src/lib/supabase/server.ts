import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { supabasePublishableKey, supabaseUrl } from "./env";

/** Client acting as the signed-in user. Row Level Security decides what it can do. */
export async function sessionClient() {
  // Signed-in pages are rendered per request, never prerendered or prefetched ahead of time.
  await connection();
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl(), supabasePublishableKey(), {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) cookieStore.set(name, value, options);
        } catch {
          // Called while rendering, where cookies are read-only. The proxy refreshes them.
        }
      },
    },
  });
}
