import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'

// Called by Vercel cron every 3 days — keeps Supabase free tier alive
export async function GET() {
  try {
    const supabase = createServerSupabaseClient()
    const { error } = await supabase.from('packages').select('id').limit(1)
    if (error) throw error
    return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() })
  } catch (err) {
    console.error('[Ping] DB unreachable:', err)
    return NextResponse.json({ status: 'error' }, { status: 500 })
  }
}
