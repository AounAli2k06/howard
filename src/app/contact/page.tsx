import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SITE_CONFIG } from '@/lib/constants'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact — Book Your Date',
  description:
    "Get in touch with Howard Beach Studios. Wedding photography inquiries, bookings, and consultations. Call 718.755.6857 or email us.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Header */}
      <div className="pt-32 pb-16 bg-ivory-200/60 border-b border-[#E7DDD2]">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">Say Hello</p>
            <h1 className="heading-xl mb-4">
              Let's create something
              <br />
              <span className="italic text-stone-500">timeless</span>
            </h1>
            <p className="font-sans text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Share a few details about your event — we'll respond within one hour during business hours.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Main content */}
      <div className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form — wider */}
            <div className="lg:col-span-3">
              <Reveal>
                <div className="bg-white border border-[#E7DDD2] rounded-3xl p-8 md:p-10">
                  <h2 className="font-serif text-2xl font-light text-stone-900 mb-8">
                    Send us a message
                  </h2>
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <Reveal delay={0.1}>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 p-5 bg-white border border-[#E7DDD2] rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-gold-600" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Studio</p>
                      <address className="not-italic font-sans text-sm text-stone-700 leading-relaxed">
                        135-05 Cross Bay Blvd<br />
                        Ozone Park, NY 11417
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-white border border-[#E7DDD2] rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-gold-600" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Call or Text</p>
                      <a href={SITE_CONFIG.phoneHref} className="font-sans text-sm text-stone-700 hover:text-gold-600 transition-colors duration-200">
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-white border border-[#E7DDD2] rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-gold-600" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Email</p>
                      <a href={SITE_CONFIG.emailHref} className="font-sans text-sm text-stone-700 hover:text-gold-600 transition-colors duration-200 break-all">
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-white border border-[#E7DDD2] rounded-2xl">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-gold-600" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Response Time</p>
                      <p className="font-sans text-sm text-stone-700">Within 1 hour</p>
                      <p className="font-sans text-xs text-stone-400 mt-0.5">Mon–Sun, 9am–9pm ET</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Google Map */}
              <Reveal delay={0.2}>
                <div className="rounded-2xl overflow-hidden border border-[#E7DDD2] h-64">
                  <iframe
                    src={SITE_CONFIG.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Howard Beach Studios location"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
