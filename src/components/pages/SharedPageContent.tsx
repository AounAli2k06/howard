import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Play, ExternalLink } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { AFFILIATE_VENUES, SITE_CONFIG } from '@/lib/constants'

// ── Trailers Page ──────────────────────────────────────────────────────────
export const trailersMetadata: Metadata = {
  title: 'Wedding & Sweet Sixteen Trailers — Cinematic Videography NYC',
  description: 'Watch cinematic wedding and sweet sixteen trailers from Howard Beach Studios. NYC cinematography at its finest.',
}

export function TrailersPageContent({ type }: { type?: string }) {
  return (
    <div className="min-h-screen bg-ivory-100">
      <div className="pt-32 pb-16 bg-ivory-200/50 border-b border-[#E7DDD2]">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">Cinematography</p>
            <h1 className="heading-xl mb-4">Wedding Trailers</h1>
            <p className="font-sans text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Cinematic films that let you relive your day, forever. Every trailer is a love story told through motion and music.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="section">
        <div className="container-custom">
          {/* Filter pills */}
          <Reveal className="flex justify-center gap-3 mb-12">
            <Link
              href="/trailers?type=wedding"
              className={`font-sans text-xs font-medium px-5 py-2.5 rounded-full border transition-all duration-200 ${
                type !== 'sweet-sixteen'
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'text-stone-500 border-[#E7DDD2] hover:text-stone-900'
              }`}
            >
              Wedding Trailers
            </Link>
            <Link
              href="/trailers?type=sweet-sixteen"
              className={`font-sans text-xs font-medium px-5 py-2.5 rounded-full border transition-all duration-200 ${
                type === 'sweet-sixteen'
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'text-stone-500 border-[#E7DDD2] hover:text-stone-900'
              }`}
            >
              Sweet Sixteen Trailers
            </Link>
          </Reveal>

          {/* Placeholder video grid — client will provide actual embed links */}
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.1}>
            {[1, 2, 3, 4].map((i) => (
              <StaggerItem key={i}>
                <div className="group relative aspect-video bg-stone-900 rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-large transition-all duration-500">
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-colors duration-300">
                      <Play size={22} className="text-white ml-1" fill="white" />
                    </div>
                    <p className="font-serif text-lg font-light text-white/70">
                      {type === 'sweet-sixteen' ? 'Sweet Sixteen Trailer' : 'Wedding Trailer'} {i}
                    </p>
                    <p className="font-sans text-xs text-white/40 mt-1">
                      Video embeds will be added by client
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.3} className="text-center mt-12">
            <p className="font-sans text-sm text-stone-500 mb-6">
              Interested in adding cinematography to your package?
            </p>
            <Link href="/packages" className="btn-primary">
              View Cinematic Package <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  )
}

// ── Affiliates Page content ────────────────────────────────────────────────
export function AffiliatesPageContent() {
  return (
    <div className="min-h-screen bg-ivory-100">
      <div className="pt-32 pb-16 bg-ivory-200/50 border-b border-[#E7DDD2]">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">Partners & Venues</p>
            <h1 className="heading-xl mb-4">Our Affiliates</h1>
            <p className="font-sans text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              We've built relationships with some of NYC's finest venues over 15 years.
              Here are our trusted partners.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="section">
        <div className="container-custom max-w-4xl">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-5" staggerDelay={0.1}>
            {AFFILIATE_VENUES.map((venue) => (
              <StaggerItem key={venue.name}>
                <div className="p-8 bg-white border border-[#E7DDD2] rounded-3xl hover:-translate-y-1 hover:shadow-medium transition-all duration-500">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-stone-900">{venue.name}</h3>
                      <p className="font-sans text-xs text-gold-600 mt-1">{venue.location}</p>
                    </div>
                    {venue.url !== '#' && (
                      <a
                        href={venue.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-300 hover:text-gold-500 transition-colors duration-200"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  <p className="font-sans text-sm text-stone-500 leading-relaxed">
                    {venue.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.3} className="text-center mt-14">
            <p className="font-sans text-sm text-stone-500 mb-6">
              Getting married at one of these venues? We'd love to be your photographer.
            </p>
            <Link href="/contact" className="btn-primary">
              Get in Touch <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
