import Link from 'next/link'
import { Check, ArrowRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { PACKAGES } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function PackagesSection() {
  return (
    <section className="section bg-stone-950">
      <div className="container-custom">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <p className="font-sans text-xs font-medium tracking-[0.15em] uppercase text-gold-500 mb-4">
            Investment
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 font-sans text-sm text-stone-400 max-w-md mx-auto leading-relaxed">
            All packages include fully edited high-resolution images delivered
            via your private online gallery with print release.
          </p>
        </Reveal>

        {/* Package cards */}
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto" staggerDelay={0.1}>
          {PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <div
                className={cn(
                  'relative rounded-3xl p-8 flex flex-col h-full transition-transform duration-300 hover:-translate-y-1',
                  pkg.highlighted
                    ? 'bg-stone-900 border border-gold-500/40'
                    : 'bg-stone-900/50 border border-stone-800'
                )}
              >
                {pkg.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gold-500 text-white font-sans text-[10px] font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-light text-white mb-1">
                    {pkg.name}
                  </h3>
                  <p className="font-sans text-xs text-stone-500 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="mb-8">
                  <p className="font-sans text-xs text-stone-500 mb-1">Starting at</p>
                  <p className={cn(
                    'font-serif text-4xl font-light',
                    pkg.highlighted ? 'text-gold-400' : 'text-gold-500'
                  )}>
                    {pkg.price}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={14} className="text-gold-500 shrink-0 mt-0.5" />
                      <span className="font-sans text-sm text-stone-300 leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={cn(
                    'w-full inline-flex items-center justify-center gap-2 font-sans font-medium text-sm px-6 py-4 rounded-full transition-all duration-300 active:scale-95',
                    pkg.highlighted
                      ? 'bg-gold-500 text-white hover:bg-gold-400 hover:shadow-gold'
                      : 'border border-stone-600 text-stone-300 hover:border-stone-400 hover:text-white'
                  )}
                >
                  Book This Package
                  <ArrowRight size={14} />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Note */}
        <Reveal delay={0.3}>
          <p className="text-center mt-10 font-sans text-xs text-stone-600">
            Need something custom?{' '}
            <Link href="/contact" className="text-gold-500 hover:text-gold-400 underline underline-offset-2 transition-colors duration-200">
              Let's build a package together
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
