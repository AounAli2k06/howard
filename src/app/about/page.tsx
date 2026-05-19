import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { LOCATIONS, SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About — Family-Owned NYC Wedding Photography Studio',
  description:
    'Howard Beach Studios is a family-owned wedding photography studio in Queens, NY. 15+ years serving couples across NYC with authentic, artful photography.',
}

const VALUES = [
  { title: 'Authentic', desc: 'Real moments over staged perfection — we document the day as it unfolds.' },
  { title: 'Artful', desc: 'An editorial eye, gentle hand, and a portfolio shaped by 15 years of craft.' },
  { title: 'Attentive', desc: 'A courteous crew that anticipates moments before they happen.' },
  { title: 'Affordable', desc: 'Heirloom quality without inflated, big-studio pricing.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Hero */}
      <div className="pt-32 pb-20 bg-ivory-200/60">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div>
                <p className="label-sm mb-5">Our Story</p>
                <h1 className="heading-xl mb-6 text-balance">
                  A family studio
                  <br />
                  <span className="italic text-stone-500">rooted in Queens, NY</span>
                </h1>
                <div className="accent-line mb-8" />
                <div className="space-y-4 font-sans text-sm text-stone-500 leading-relaxed">
                  <p>
                    Howard Beach Studios began with a single camera, a love letter to New York City,
                    and the belief that wedding photography should feel less like a production and
                    more like a memory in motion. Fifteen years and hundreds of couples later,
                    that philosophy hasn't changed.
                  </p>
                  <p>
                    We're a small, family-run team that takes a limited number of weddings each year
                    — because we believe every couple deserves our full attention, our best work,
                    and a photographer who actually cares about their story.
                  </p>
                  <p>
                    Our studio is based in Howard Beach, Queens, on the border of Brooklyn —
                    right in the heart of the NYC communities we serve.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.15}>
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                <Image
                  src="https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS_9609-scaled-1.jpg"
                  alt="Howard Beach Studios team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="section bg-ivory-100">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="label-sm mb-4">What We Believe</p>
            <h2 className="heading-md">Our values</h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerDelay={0.08}>
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="p-7 border border-[#E7DDD2] rounded-3xl hover:bg-ivory-200 transition-colors duration-300">
                  <h3 className="font-serif text-2xl font-light text-gold-600 mb-3">{v.title}</h3>
                  <p className="font-sans text-sm text-stone-500 leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* Areas served */}
      <div className="section-sm bg-ivory-300/40 py-16">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">Areas We Serve</p>
            <h2 className="heading-md mb-10">All across the NYC metro</h2>
            <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-10">
              {LOCATIONS.map((loc) => (
                <span
                  key={loc}
                  className="font-sans text-xs font-medium text-stone-600 border border-[#E0D0BC] bg-white rounded-full px-4 py-2"
                >
                  {loc}
                </span>
              ))}
            </div>
            <Link href="/contact" className="btn-primary">
              Plan Your Day With Us <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Studio photos */}
      <div className="section bg-ivory-100">
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="label-sm mb-4">Our Work</p>
            <h2 className="heading-md">A glimpse of what we do</h2>
          </Reveal>
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-3" staggerDelay={0.06}>
            {[
              'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS_8586-scaled-1.jpg',
              'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS_1053-scaled-1.jpg',
              'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS110-911.jpg',
              'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/DSC_9565-scaled-1.jpg',
            ].map((src, i) => (
              <StaggerItem key={i}>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image src={src} alt="Howard Beach Studios photography" fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.3} className="text-center mt-8">
            <Link href="/gallery" className="btn-outline">
              View Full Gallery <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
