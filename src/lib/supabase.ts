import { createClient as createSupabaseClient } from '@supabase/supabase-js'

const URL  = process.env.NEXT_PUBLIC_SUPABASE_URL!
// const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const ANON = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
const SVC  = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Browser client — used in Client Components
export function createClient() {
  return createSupabaseClient(URL, ANON)
}

// Server client — used in Server Components & API routes (same anon key, no cookies needed for public data)
export function createServerSupabaseClient() {
  return createSupabaseClient(URL, ANON)
}

// Admin client — bypasses RLS, SERVER-SIDE ONLY, never expose to browser
export function createAdminClient() {
  return createSupabaseClient(URL, SVC, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
