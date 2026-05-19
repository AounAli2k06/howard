import crypto from 'crypto'

const CLOUD  = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!
const KEY    = process.env.CLOUDINARY_API_KEY!
const SECRET = process.env.CLOUDINARY_API_SECRET!

// Generate a signed Cloudinary upload signature — server-side only
export function generateSignature(params: Record<string, string>): string {
  const sorted = Object.keys(params)
    .sort()
    .map(k => `${k}=${params[k]}`)
    .join('&')
  return crypto
    .createHash('sha256')
    .update(sorted + SECRET)
    .digest('hex')
}

// Build the Cloudinary upload URL
export function getUploadUrl(): string {
  return `https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`
}

// Build a Cloudinary delivery URL with auto format + quality
export function buildCloudinaryUrl(publicId: string, options?: {
  width?: number
  height?: number
  crop?: string
  quality?: string
}): string {
  const { width, height, crop = 'fill', quality = 'auto' } = options ?? {}
  const transforms = [
    `f_auto`,
    `q_${quality}`,
    width  ? `w_${width}`  : '',
    height ? `h_${height}` : '',
    width || height ? `c_${crop}` : '',
  ].filter(Boolean).join(',')
  return `https://res.cloudinary.com/${CLOUD}/image/upload/${transforms}/${publicId}`
}

export { CLOUD, KEY }
