import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { sanitizeInput, checkRateLimit } from '@/lib/utils'
import { createAdminClient } from '@/lib/supabase'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = process.env.RESEND_FROM_EMAIL!
const TO   = process.env.RESEND_TO_EMAIL!

const schema = z.object({
  name:      z.string().min(2).max(100),
  email:     z.string().email(),
  phone:     z.string().max(20).optional().default(''),
  eventDate: z.string().optional().default(''),
  eventType: z.string().min(1).max(50),
  venue:     z.string().max(100).optional().default(''),
  message:   z.string().min(10).max(2000),
})

export async function POST(req: NextRequest) {
  console.log('[ENV CHECK]', {
    hasUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    hasAnon: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    hasSvc: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    hasResendKey: !!process.env.RESEND_API_KEY,
    hasFrom: !!process.env.RESEND_FROM_EMAIL,
    hasTo: !!process.env.RESEND_TO_EMAIL,
  })
  try {
    // Rate limit: 5 submissions per IP per hour
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
    const { allowed } = checkRateLimit(`contact:${ip}`, 5, 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json({ error: 'Too many requests. Please wait and try again.' }, { status: 429 })
    }

    const body   = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid form data.', details: parsed.error.flatten() }, { status: 400 })
    }

    const d = {
      name:      sanitizeInput(parsed.data.name),
      email:     sanitizeInput(parsed.data.email),
      phone:     parsed.data.phone     ? sanitizeInput(parsed.data.phone)     : 'Not provided',
      eventDate: parsed.data.eventDate ? parsed.data.eventDate                : 'Not specified',
      eventType: sanitizeInput(parsed.data.eventType),
      venue:     parsed.data.venue     ? sanitizeInput(parsed.data.venue)     : 'Not specified',
      message:   sanitizeInput(parsed.data.message),
    }

    // Log inquiry to Supabase
    const supabase = createAdminClient()
    const { error: dbError } = await supabase.from('inquiries').insert({
    
     name:       d.name,
     email:      d.email,
     phone:      d.phone,
     event_date: d.eventDate || null,
     event_type: d.eventType,
     venue:      d.venue,
     message:    d.message,
     source:     'contact',
  })
      if (dbError) console.error('[Supabase error]', dbError)


    // Email to studio
    await resend.emails.send({
      from:    FROM,
      to:      TO,
      reply_to: d.email,
      subject: `New inquiry from ${d.name} — ${d.eventType}`,
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;padding:32px;background:#FDFAF7">
          <h1 style="font-size:22px;font-weight:300;color:#1C1917;margin-bottom:4px">New Inquiry</h1>
          <p style="font-family:sans-serif;font-size:11px;color:#C9A96E;letter-spacing:2px;text-transform:uppercase;margin-bottom:28px">${d.eventType}</p>
          <table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:13px">
            ${[['Name',d.name],['Email',d.email],['Phone',d.phone],['Event Date',d.eventDate],['Event Type',d.eventType],['Venue',d.venue]].map(([label,value])=>`
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #F0EBE3;color:#9E9E9E;width:35%;text-transform:uppercase;font-size:11px;letter-spacing:1px">${label}</td>
              <td style="padding:10px 0;border-bottom:1px solid #F0EBE3;color:#1C1917">${value}</td>
            </tr>`).join('')}
          </table>
          <div style="margin-top:24px;padding:20px;background:#F5EDE0;border-radius:12px">
            <p style="font-family:sans-serif;font-size:11px;color:#9E9E9E;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Message</p>
            <p style="font-size:15px;color:#1C1917;line-height:1.7;margin:0">${d.message}</p>
          </div>
          <p style="margin-top:28px;font-family:sans-serif;font-size:11px;color:#A8A29E;text-align:center">Reply to this email to respond to ${d.name}</p>
        </div>`,
    })

    // Auto-reply to client
    await resend.emails.send({
      from:    FROM,
      to:      d.email,
      subject: 'We received your inquiry — Howard Beach Studios',
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;padding:32px;background:#FDFAF7">
          <h1 style="font-size:26px;font-weight:300;color:#1C1917;margin-bottom:16px">Thank you, ${d.name}.</h1>
          <p style="font-family:sans-serif;font-size:14px;color:#57534E;line-height:1.7;margin-bottom:14px">
            We've received your inquiry and will be in touch within 1 hour during business hours.
          </p>
          <p style="font-family:sans-serif;font-size:14px;color:#57534E;line-height:1.7;margin-bottom:28px">
            In the meantime, browse our gallery at howardbeachstudios.com or call us at 718.755.6857.
          </p>
          <p style="font-family:Georgia,serif;font-size:13px;color:#C9A96E;font-style:italic">— The Howard Beach Studios Team</p>
        </div>`,
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('[Contact API]', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
