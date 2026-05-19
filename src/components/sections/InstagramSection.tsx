import Image from 'next/image'
import Link from 'next/link'
import { Instagram } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SITE_CONFIG } from '@/lib/constants'
import { SITE_IMAGES } from '@/lib/images'

export function InstagramSection() {
  const igImages = SITE_IMAGES.slice(0, 8)

  return (
    <section className="section-sm bg-ivory-100 overflow-hidden">
      <div className="container-custom">
        <Reveal className="flex items-center justify-between mb-8">
          <div>
            <p className="label-sm mb-2">Follow Along</p>
            <h2 className="font-serif text-3xl font-light text-stone-900">
              {SITE_CONFIG.socials.instagramHandle}
            </h2>
          </div>
          <a
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 font-sans text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors duration-200"
          >
            <Instagram size={16} />
            Follow Us
          </a>
        </Reveal>
      </div>

      {/* Full-width scrollable strip */}
      <div className="flex gap-3 overflow-x-auto pb-4 px-4 sm:px-6 lg:px-8 scrollbar-hide no-scrollbar">
        {igImages.map((img, i) => (
          <a
            key={img.id}
            href={SITE_CONFIG.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative shrink-0 w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="200px"
            />
            <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-all duration-300 flex items-center justify-center">
              <Instagram
                size={20}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </a>
        ))}
        {/* Final CTA tile */}
        <a
          href={SITE_CONFIG.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-stone-900 flex flex-col items-center justify-center gap-3 hover:bg-stone-800 transition-colors duration-300"
        >
          <Instagram size={24} className="text-gold-400" />
          <span className="font-sans text-xs text-white text-center leading-snug px-4">
            Follow us on Instagram
          </span>
        </a>
      </div>
    </section>
  )
}
