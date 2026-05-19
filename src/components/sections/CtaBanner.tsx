import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SITE_CONFIG } from '@/lib/constants'

export function CtaBanner() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://www.howardbeachstudios.com/wp-content/uploads/2020/02/Home-Page-110.jpg"
          alt="Howard Beach Studios wedding photography"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-stone-950/75" />
      </div>

      <div className="relative container-custom text-center">
        <Reveal>
          <p className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-gold-400 mb-6">
            Limited Dates Available
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight text-balance mb-6">
            Your wedding day deserves
            <br />
            <span className="italic text-gold-300">to live forever</span>
          </h2>
          <p className="font-sans text-sm text-white/60 max-w-md mx-auto leading-relaxed mb-10">
            We book quickly — especially for summer and fall dates.
            Reach out today to check availability for your date.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn-primary"
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 border border-white/30 text-white font-sans font-medium text-sm px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
            >
              <Phone size={15} />
              Call or Text: {SITE_CONFIG.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
