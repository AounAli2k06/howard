import Link from 'next/link'
import { Camera, Film, Heart, Sparkles, Star, User, ArrowRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { SERVICES } from '@/lib/constants'

const ICON_MAP: Record<string, React.ElementType> = {
  Camera,
  Film,
  Heart,
  Sparkles,
  Star,
  User,
}

export function ServicesSection() {
  return (
    <section className="section bg-ivory-100">
      <div className="container-custom">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <p className="label-sm mb-4">What We Do</p>
          <h2 className="heading-lg text-balance">
            Crafted coverage for
            <br />
            life's biggest moments
          </h2>
        </Reveal>

        {/* Grid */}
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.08}>
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] ?? Camera
            const isHighlighted = index === 2

            return (
              <StaggerItem key={service.title}>
                <Link
                  href={service.href}
                  className={`group block p-8 rounded-3xl border transition-all duration-500 ease-out-expo
                    ${isHighlighted
                      ? 'bg-ivory-300 border-[#E0D0BC]'
                      : 'border-[#E7DDD2] hover:bg-ivory-200 hover:border-[#D4C5B0]'
                    } hover:-translate-y-1 hover:shadow-medium`}
                >
                  <div className="mb-5">
                    <Icon
                      size={24}
                      className="text-gold-500 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-stone-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-stone-500 leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-gold-600 group-hover:gap-3 transition-all duration-300">
                    Learn More <ArrowRight size={12} />
                  </span>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
