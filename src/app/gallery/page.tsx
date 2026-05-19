import type { Metadata } from 'next'
import { Suspense } from 'react'
import { GalleryPage } from './GalleryPage'

export const metadata: Metadata = {
  title: 'Gallery — Wedding, Engagement & Event Photography',
  description:
    'Browse Howard Beach Studios full portfolio — weddings, engagement sessions, sweet sixteens, communions, headshots, and graduation photography across NYC.',
}

export default function Page() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ivory-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <GalleryPage />
    </Suspense>
  )
}
