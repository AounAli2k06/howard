import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { generateSignature, getUploadUrl, CLOUD, KEY } from '@/lib/cloudinary'
import { checkRateLimit } from '@/lib/utils'

// Max 10MB per file
const MAX_SIZE = 10 * 1024 * 1024

export async function POST(req: NextRequest) {
  try {
    // Rate limit: 30 uploads per IP per hour
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'
    const { allowed } = checkRateLimit(`upload:${ip}`, 30, 60 * 60 * 1000)
    if (!allowed) {
      return NextResponse.json({ error: 'Too many uploads. Try again later.' }, { status: 429 })
    }

    const formData = await req.formData()
    const file     = formData.get('file')     as File   | null
    const category = (formData.get('category') as string) || 'ceremony'
    const alt      = (formData.get('alt')      as string) || ''

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large. Max 10MB.' }, { status: 400 })
    }
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files allowed.' }, { status: 400 })
    }

    // Build Cloudinary signed upload params
    const timestamp  = String(Math.floor(Date.now() / 1000))
    const folder     = `howard-beach/${category}`
    const publicId   = `howard-beach/${category}/${Date.now()}`

    const sigParams  = { folder, public_id: publicId, timestamp }
    const signature  = generateSignature(sigParams)

    // Upload to Cloudinary
    const cldForm = new FormData()
    cldForm.append('file',       file)
    cldForm.append('api_key',    KEY)
    cldForm.append('timestamp',  timestamp)
    cldForm.append('signature',  signature)
    cldForm.append('folder',     folder)
    cldForm.append('public_id',  publicId)

    const cldRes  = await fetch(getUploadUrl(), { method: 'POST', body: cldForm })
    const cldData = await cldRes.json()

    if (!cldRes.ok) {
      console.error('[Upload] Cloudinary error:', cldData)
      return NextResponse.json(
        { error: cldData?.error?.message ?? 'Cloudinary upload failed.' },
        { status: 500 }
      )
    }

    // Save to Supabase
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from('gallery_images')
      .insert({
        src:       cldData.secure_url,
        alt:       alt || file.name.replace(/\.[^/.]+$/, ''),
        width:     cldData.width,
        height:    cldData.height,
        category,
        public_id: cldData.public_id,
      })
      .select()
      .single()

    if (error) {
      console.error('[Upload] Supabase error:', error)
      return NextResponse.json({ error: 'Database save failed.' }, { status: 500 })
    }

    return NextResponse.json({ success: true, image: data }, { status: 201 })
  } catch (err) {
    console.error('[Upload] Unexpected error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
