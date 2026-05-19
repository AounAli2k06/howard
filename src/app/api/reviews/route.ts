import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient, createServerSupabaseClient } from '@/lib/supabase'
import { checkRateLimit, sanitizeInput } from '@/lib/utils'
import { z } from 'zod'

const schema = z.object({
  name:      z.string().min(2).max(100),
  location:  z.string().max(100).optional().default(''),
  rating:    z.number().int().min(1).max(5).default(5),
  body:      z.string().min(20).max(1000),
  eventType: z.string().max(50).optional().default('Wedding'),
})

// GET — fetch all approved reviews (public)
export async function GET() {
  try {
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase
      .from('reviews')
      .select('id,name,location,rating,body,event_type,created_at')
      .eq('approved', true)
      .order('created_at', { ascending: false })
    if (error) throw error
    return NextResponse.json({ reviews: data }, { status: 200 })
  } catch (err) {
    console.error('[Reviews GET]', err)
    return NextResponse.json({ error: 'Failed to fetch reviews.' }, { status: 500 })
  }
}

// POST — submit a review (goes pending, admin must approve)
export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
    const { allowed } = checkRateLimit(`review:${ip}`, 2, 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json({ error: 'Too many submissions.' }, { status: 429 })
    }

    const body   = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data.' }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { error } = await supabase.from('reviews').insert({
      name:       sanitizeInput(parsed.data.name),
      location:   sanitizeInput(parsed.data.location),
      rating:     parsed.data.rating,
      body:       sanitizeInput(parsed.data.body),
      event_type: sanitizeInput(parsed.data.eventType),
      approved:   false,
    })
    if (error) throw error

    return NextResponse.json({ success: true, message: 'Review submitted for approval.' })
  } catch (err) {
    console.error('[Reviews POST]', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
