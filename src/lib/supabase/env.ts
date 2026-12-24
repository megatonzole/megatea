function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}.`);
  return value;
}

export const supabaseUrl = () => required("SUPABASE_URL");
export const supabasePublishableKey = () => required("SUPABASE_PUBLISHABLE_KEY");
/** Server only. Bypasses Row Level Security; used solely for managing user accounts. */
export const supabaseSecretKey = () => required("SUPABASE_SECRET_KEY");
