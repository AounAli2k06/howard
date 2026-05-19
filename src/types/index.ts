// ============================================
// HOWARD BEACH STUDIOS — CORE TYPES
// ============================================

export type GalleryCategory =
  | 'all'
  | 'preparation'
  | 'bride-groom'
  | 'ceremony'
  | 'wedding-party'
  | 'reception'
  | 'first-look'
  | 'fun'
  | 'engagement'
  | 'sweet-sixteen'
  | 'communion'
  | 'headshots'
  | 'graduation'

export interface GalleryImage {
  id: string
  src: string
  alt: string
  width: number
  height: number
  category: GalleryCategory
  blurDataUrl?: string
  createdAt: string
}

export interface Review {
  id: string
  name: string
  location: string
  rating: number
  body: string
  eventType: string
  approved: boolean
  createdAt: string
}

export interface Package {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  highlighted: boolean
  order: number
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage: string
  category: string
  tags: string[]
  publishedAt: string
}

export interface ContactFormData {
  name: string
  email: string
  phone: string
  eventDate: string
  eventType: string
  venue: string
  message: string
}

export interface InquiryFormData {
  email: string
  eventDate: string
  eventType: string
  message: string
}

export type NavItem = {
  label: string
  href: string
  children?: NavItem[]
  external?: boolean
}
