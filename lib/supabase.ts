// Supabase integration-ready stub (Phase 2).
// Returns null in demo mode — the app then uses local persistence.
// To enable: create a Supabase project, run supabase/migrations/0001_init.sql,
// set NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local,
// and install @supabase/supabase-js. No keys are ever hardcoded here.
export function supabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}
export const isSupabaseConfigured = () => supabaseConfig() !== null;
