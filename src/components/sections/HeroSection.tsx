'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { HERO_IMAGE } from '@/lib/images'
import { SITE_CONFIG } from '@/lib/constants'

const HERO_IMAGES = [
  'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/OGUZ7410-scaled-1.jpg',
  'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS110-996.jpg',
  'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/Home-Page-110.jpg',
]

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[1000px] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGES[0]}
          alt="Howard Beach Studios — NYC Wedding Photography"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/40 to-stone-950/70" />
        {/* Subtle grain */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-xs font-medium tracking-[0.25em] uppercase text-gold-300 mb-6"
        >
          NYC · Est. 2009
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-none tracking-tight max-w-4xl"
        >
          Your Story,
          <br />
          <span className="text-gold-300 italic">Beautifully Told</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-sans text-sm md:text-base font-light text-white/75 max-w-xl leading-relaxed"
        >
          NYC's premier wedding photography & cinematography studio —
          serving Queens, Brooklyn, Long Island & beyond.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 border border-white/60 text-white font-sans font-medium text-sm px-8 py-4 rounded-full transition-all duration-300 hover:bg-white hover:text-stone-900 hover:-translate-y-0.5 active:scale-95"
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="btn-primary"
          >
            Book a Free Consultation
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-white/50 group-hover:text-white/80 transition-colors duration-200">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} className="text-white/50 group-hover:text-white/80 transition-colors duration-200" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
