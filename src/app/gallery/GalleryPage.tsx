'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { Reveal } from '@/components/animations/Reveal'
import { SITE_IMAGES } from '@/lib/images'
import { createClient } from '@/lib/supabase'
import type { GalleryCategory, GalleryImage } from '@/types'

const BATCH = 16

const CATEGORIES: { label: string; value: GalleryCategory }[] = [
  { label: 'All',           value: 'all' },
  { label: 'Wedding',       value: 'ceremony' },
  { label: 'Bride & Groom', value: 'bride-groom' },
  { label: 'Engagement',    value: 'engagement' },
  { label: 'Sweet Sixteen', value: 'sweet-sixteen' },
  { label: 'Communion',     value: 'communion' },
  { label: 'Headshots',     value: 'headshots' },
  { label: 'Graduation',    value: 'graduation' },
]

export function GalleryPage() {
  const searchParams    = useSearchParams()
  const initialCat      = (searchParams.get('category') as GalleryCategory) ?? 'all'

  const [allImages,     setAllImages]     = useState<GalleryImage[]>(SITE_IMAGES) // start with static
  const [displayed,     setDisplayed]     = useState<GalleryImage[]>([])
  const [activeCategory,setActiveCategory]= useState<GalleryCategory>(initialCat)
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const [isLoading,     setIsLoading]     = useState(false)
  const [dbLoaded,      setDbLoaded]      = useState(false)

  const nextBatchRef   = useRef<GalleryImage[]>([])
  const currentIdxRef  = useRef(0)

  // Load images from Supabase — merge with static (DB takes priority)
  useEffect(() => {
    const supabase = createClient()
    supabase
      .from('gallery_images')
      .select('id,src,alt,width,height,category,created_at')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) {
          // Merge: DB images first, then static images not already in DB
          const dbSrcs = new Set(data.map((d: any) => d.src))
          const staticOnly = SITE_IMAGES.filter(s => !dbSrcs.has(s.src))
          setAllImages([...data, ...staticOnly] as GalleryImage[])
        }
        setDbLoaded(true)
      })
  }, [])

  // Filter by category
  const filtered = activeCategory === 'all'
    ? allImages
    : allImages.filter(img => img.category === activeCategory)

  // Reset and load first batch when category or images change
  useEffect(() => {
    currentIdxRef.current = 0
    const first = filtered.slice(0, BATCH)
    setDisplayed(first)
    currentIdxRef.current = first.length
    nextBatchRef.current  = filtered.slice(BATCH, BATCH * 2)
    setLightboxIndex(-1)
  }, [activeCategory, allImages])

  // Prefetch-on-threshold load more
  const loadMore = useCallback(() => {
    if (isLoading || currentIdxRef.current >= filtered.length) return
    if (!nextBatchRef.current.length) return
    setIsLoading(true)
    setTimeout(() => {
      setDisplayed(prev => [...prev, ...nextBatchRef.current])
      currentIdxRef.current    += nextBatchRef.current.length
      nextBatchRef.current      = filtered.slice(currentIdxRef.current, currentIdxRef.current + BATCH)
      setIsLoading(false)
    }, 250)
  }, [isLoading, filtered])

  const [triggerRef, triggerInView] = useInView({ threshold: 0, rootMargin: '600px' })
  useEffect(() => { if (triggerInView) loadMore() }, [triggerInView, loadMore])

  const slides = displayed.map(img => ({ src: img.src, alt: img.alt }))

  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Header */}
      <div className="pt-32 pb-12 bg-ivory-200/50">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">Portfolio</p>
            <h1 className="heading-xl mb-4">The Gallery</h1>
            <p className="font-sans text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              15 years. Hundreds of love stories. Browse our curated portfolio of favourite moments.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Category filter */}
      <div className="sticky top-18 md:top-20 z-30 bg-ivory-100/95 backdrop-blur-md border-b border-[#E7DDD2]">
        <div className="container-custom py-4 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map(cat => (
              <button key={cat.value} onClick={() => setActiveCategory(cat.value)}
                className={`font-sans text-xs font-medium px-5 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat.value
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-500 hover:text-stone-900 hover:bg-ivory-300'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      <div className="container-custom py-12">
        <AnimatePresence mode="wait">
          <motion.div key={activeCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }} className="columns-1 sm:columns-2 lg:columns-3 gap-3">
            {displayed.map((image, index) => (
              <motion.div key={image.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index < BATCH ? (index % 9) * 0.04 : 0, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid mb-3">
                <button onClick={() => setLightboxIndex(index)}
                  className="group relative w-full overflow-hidden rounded-2xl block">
                  <div className="relative w-full" style={{ aspectRatio: image.width > image.height ? '4/3' : '3/4' }}>
                    <Image src={image.src} alt={image.alt} fill
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading={index < 6 ? 'eager' : 'lazy'} />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-all duration-500" />
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {displayed.length === 0 && (
          <div className="text-center py-24">
            <p className="font-serif text-2xl font-light text-stone-400 mb-2">No images in this category</p>
            <p className="font-sans text-sm text-stone-400">Check back soon.</p>
          </div>
        )}

        <div ref={triggerRef} className="h-1 mt-4" />

        {isLoading && (
          <div className="flex justify-center py-10">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone-400 animate-pulse">
              Loading more memories…
            </p>
          </div>
        )}

        {!isLoading && currentIdxRef.current >= filtered.length && displayed.length > 0 && (
          <p className="text-center font-sans text-xs text-stone-400 py-10 tracking-wider">
            — End of gallery —
          </p>
        )}
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        on={{ view: ({ index }) => setLightboxIndex(index) }}
      />
    </div>
  )
}
