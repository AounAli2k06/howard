import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { sanitizeInput, checkRateLimit } from '@/lib/utils'
import { createAdminClient } from '@/lib/supabase'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM   = process.env.RESEND_FROM_EMAIL!
const TO     = process.env.RESEND_TO_EMAIL!

const schema = z.object({
  email:     z.string().email(),
  eventDate: z.string().min(1),
  eventType: z.string().min(1).max(50),
  message:   z.string().min(10).max(1000),
})

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
    const { allowed } = checkRateLimit(`inquire:${ip}`, 3, 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json({ error: 'Too many requests.' }, { status: 429 })
    }

    const body   = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data.' }, { status: 400 })
    }

    const d = {
      email:     sanitizeInput(parsed.data.email),
      eventDate: parsed.data.eventDate,
      eventType: sanitizeInput(parsed.data.eventType),
      message:   sanitizeInput(parsed.data.message),
    }

    // Log to Supabase
    const supabase = createAdminClient()
    await supabase.from('inquiries').insert({
      email:      d.email,
      event_date: d.eventDate,
      event_type: d.eventType,
      message:    d.message,
      source:     'widget',
    })

    // Notify studio
    await resend.emails.send({
      from:    FROM,
      to:      TO,
      reply_to: d.email,
      subject: `Quick Inquiry — ${d.eventType} on ${d.eventDate}`,
      html: `
        <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:24px;background:#FDFAF7">
          <h2 style="font-family:Georgia,serif;font-weight:300;color:#1C1917;margin-bottom:16px">New Availability Inquiry</h2>
          <p><strong>Email:</strong> ${d.email}</p>
          <p><strong>Event Date:</strong> ${d.eventDate}</p>
          <p><strong>Event Type:</strong> ${d.eventType}</p>
          <p><strong>Message:</strong><br/>${d.message}</p>
        </div>`,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('[Inquire API]', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
