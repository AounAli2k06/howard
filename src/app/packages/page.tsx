import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, ArrowRight, Plus, Minus } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { PACKAGES, FAQ_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { FaqAccordion } from './FaqAccordion'

export const metadata: Metadata = {
  title: 'Wedding Photography Packages & Pricing — NYC',
  description:
    'Transparent wedding photography packages starting at $1,800. Essential, Signature, and Cinematic packages available. Serving all of NYC and Long Island.',
}

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Header */}
      <div className="pt-32 pb-16 bg-stone-950">
        <div className="container-custom text-center">
          <Reveal>
            <p className="font-sans text-xs font-medium tracking-[0.15em] uppercase text-gold-500 mb-4">
              Packages & Pricing
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light text-white tracking-tight mb-4">
              Simple, transparent pricing
            </h1>
            <p className="font-sans text-sm text-stone-400 max-w-lg mx-auto leading-relaxed">
              We believe great wedding photography should be accessible.
              No hidden fees, no surprises — just beautiful work at honest prices.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Packages */}
      <div className="bg-stone-950 pb-24">
        <div className="container-custom">
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto" staggerDelay={0.1}>
            {PACKAGES.map((pkg) => (
              <StaggerItem key={pkg.id}>
                <div
                  className={cn(
                    'relative rounded-3xl p-8 flex flex-col h-full',
                    pkg.highlighted
                      ? 'bg-stone-900 border border-gold-500/40'
                      : 'bg-stone-900/40 border border-stone-800'
                  )}
                >
                  {pkg.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-gold-500 text-white font-sans text-[10px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <h3 className="font-serif text-2xl font-light text-white mb-2">{pkg.name}</h3>
                  <p className="font-sans text-xs text-stone-500 mb-6 leading-relaxed">{pkg.description}</p>
                  <div className="mb-8">
                    <p className="font-sans text-xs text-stone-500 mb-1">Starting at</p>
                    <p className="font-serif text-4xl font-light text-gold-400">{pkg.price}</p>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <Check size={14} className="text-gold-500 shrink-0 mt-0.5" />
                        <span className="font-sans text-sm text-stone-300 leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={cn(
                      'w-full inline-flex items-center justify-center gap-2 font-sans font-medium text-sm px-6 py-4 rounded-full transition-all duration-300',
                      pkg.highlighted
                        ? 'bg-gold-500 text-white hover:bg-gold-400'
                        : 'border border-stone-700 text-stone-300 hover:border-stone-500 hover:text-white'
                    )}
                  >
                    Book This Package <ArrowRight size={14} />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.3}>
            <p className="text-center mt-8 font-sans text-xs text-stone-600">
              Need something custom?{' '}
              <Link href="/contact" className="text-gold-500 hover:text-gold-400 underline underline-offset-2">
                Let's talk
              </Link>
            </p>
          </Reveal>
        </div>
      </div>

      {/* What's included detail */}
      <div className="section bg-ivory-100">
        <div className="container-custom max-w-3xl">
          <Reveal className="text-center mb-12">
            <p className="label-sm mb-4">What's Always Included</p>
            <h2 className="heading-md">Every package comes with</h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.07}>
            {[
              'Fully edited high-resolution images',
              'Private password-protected online gallery',
              'Full print release — print anywhere, forever',
              'Dedicated, courteous photography crew',
              'Photojournalistic + fine-art editing style',
              'Secure digital backup of all images',
              'Pre-wedding consultation call',
              'Timeline & shot list assistance',
            ].map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 p-5 bg-white border border-[#E7DDD2] rounded-2xl">
                  <Check size={14} className="text-gold-500 shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-stone-700 leading-snug">{item}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* FAQ */}
      <div className="section-sm bg-ivory-200/50 pb-20">
        <div className="container-custom max-w-2xl">
          <Reveal className="text-center mb-12">
            <p className="label-sm mb-4">Questions?</p>
            <h2 className="heading-md">Frequently asked</h2>
          </Reveal>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </div>

      {/* CTA */}
      <div className="section-sm bg-ivory-100 border-t border-[#E7DDD2]">
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="heading-sm mb-4">Ready to secure your date?</h2>
            <p className="font-sans text-sm text-stone-500 mb-8 max-w-sm mx-auto">
              Popular dates book 6–12 months in advance. Get in touch today.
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
