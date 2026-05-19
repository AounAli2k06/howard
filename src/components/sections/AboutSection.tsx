import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { LOCATIONS } from '@/lib/constants'

export function AboutSection() {
  return (
    <section className="section bg-ivory-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <Reveal direction="left">
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                <Image
                  src="https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS_9609-scaled-1.jpg"
                  alt="Howard Beach Studios — NYC Wedding Photography"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating accent card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-medium p-6 max-w-[200px]">
                <p className="font-serif text-3xl font-light text-stone-900">15+</p>
                <p className="font-sans text-xs text-stone-500 mt-1 leading-snug">
                  Years capturing love in New York City
                </p>
                <div className="w-8 h-0.5 bg-gold-500 mt-3" />
              </div>
              {/* Top-left accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-soft">
                <Image
                  src="https://www.howardbeachstudios.com/wp-content/uploads/2020/02/Home-Page-11.jpg"
                  alt="Engagement photography NYC"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right" delay={0.15}>
            <div>
              <p className="label-sm mb-5">Our Story</p>
              <h2 className="heading-lg mb-6 text-balance">
                15 years of capturing love in New York City
              </h2>
              <div className="accent-line mb-8" />

              <div className="space-y-4 font-sans text-sm text-stone-500 leading-relaxed">
                <p>
                  Howard Beach Studios is a family-owned wedding photography and cinematography
                  studio rooted in Queens, NY. For over 15 years, we've been trusted by hundreds
                  of couples across NYC — from intimate ceremonies under the Brooklyn Bridge to
                  grand ballroom receptions at Russo's on the Bay and Jericho Terrace.
                </p>
                <p>
                  Our dedicated, courteous crew blends into your day, capturing genuine moments
                  with a photojournalistic and fine-art approach. We don't just take photos —
                  we tell your love story.
                </p>
                <p>
                  Best of all, we offer affordable wedding photography and cinematography packages
                  to meet your needs and your budget — without ever compromising on quality.
                </p>
              </div>

              {/* Locations */}
              <div className="mt-8 p-6 bg-ivory-200 rounded-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin size={14} className="text-gold-500" />
                  <p className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-stone-500">
                    Areas We Serve
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.slice(0, 8).map((loc) => (
                    <span
                      key={loc}
                      className="font-sans text-xs text-stone-600 bg-white border border-[#E7DDD2] rounded-full px-3 py-1"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <Link href="/about" className="btn-outline">
                  Meet the Team
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
