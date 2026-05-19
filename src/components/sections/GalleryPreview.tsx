'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SITE_IMAGES } from '@/lib/images'
import type { GalleryImage } from '@/types'

const BATCH_SIZE = 12
const PREFETCH_THRESHOLD = 0.75 // prefetch when 75% through current batch

export function GalleryPreview() {
  const [displayed, setDisplayed] = useState<GalleryImage[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(-1)
  const [isLoading, setIsLoading] = useState(false)
  const nextBatchRef = useRef<GalleryImage[]>([])
  const currentIndexRef = useRef(0)

  // Initialize with first batch
  useEffect(() => {
    const firstBatch = SITE_IMAGES.slice(0, BATCH_SIZE)
    setDisplayed(firstBatch)
    currentIndexRef.current = BATCH_SIZE
    // Immediately prefetch next batch into memory
    nextBatchRef.current = SITE_IMAGES.slice(BATCH_SIZE, BATCH_SIZE * 2)
  }, [])

  // Trigger — fires when user is near the end of current batch
  const loadMore = useCallback(() => {
    if (isLoading || currentIndexRef.current >= SITE_IMAGES.length) return
    setIsLoading(true)

    // Next batch is already prefetched — append instantly
    setTimeout(() => {
      setDisplayed((prev) => [...prev, ...nextBatchRef.current])
      currentIndexRef.current += nextBatchRef.current.length
      // Prefetch the batch after that
      nextBatchRef.current = SITE_IMAGES.slice(
        currentIndexRef.current,
        currentIndexRef.current + BATCH_SIZE
      )
      setIsLoading(false)
    }, 200) // small delay for smooth UX
  }, [isLoading])

  // Intersection observer for prefetch trigger
  const [triggerRef, triggerInView] = useInView({
    threshold: 0,
    rootMargin: '400px', // trigger 400px before reaching the end
  })

  useEffect(() => {
    if (triggerInView) loadMore()
  }, [triggerInView, loadMore])

  // Lightbox slides
  const slides = displayed.map((img) => ({ src: img.src, alt: img.alt }))

  return (
    <section className="section bg-ivory-200/50">
      <div className="container-custom">
        {/* Header */}
        <Reveal className="flex items-end justify-between mb-12">
          <div>
            <p className="label-sm mb-4">Portfolio</p>
            <h2 className="heading-lg">A glimpse into our world</h2>
          </div>
          <Link
            href="/gallery"
            className="hidden sm:inline-flex items-center gap-2 font-sans text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors duration-200 group"
          >
            View Full Gallery
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </Reveal>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          <AnimatePresence>
            {displayed.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index < BATCH_SIZE ? (index % BATCH_SIZE) * 0.05 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="break-inside-avoid mb-3"
              >
                <button
                  onClick={() => setLightboxIndex(index)}
                  className="group relative w-full overflow-hidden rounded-2xl block"
                >
                  <div
                    className="relative w-full"
                    style={{
                      aspectRatio: image.width > image.height ? '4/3' : '3/4',
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading={index < 6 ? 'eager' : 'lazy'}
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-all duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Prefetch trigger — invisible div at 75% scroll */}
        <div ref={triggerRef} className="h-1" />

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone-400 animate-pulse">
              Loading more memories...
            </p>
          </div>
        )}

        {/* CTA */}
        <Reveal className="flex justify-center mt-12">
          <Link href="/gallery" className="btn-outline">
            View Full Gallery
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={slides}
        on={{ view: ({ index }) => setLightboxIndex(index) }}
      />
    </section>
  )
}
