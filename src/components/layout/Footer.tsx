import Link from 'next/link'
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

const footerLinks = {
  explore: [
    { label: 'Home', href: '/' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Packages', href: '/packages' },
    { label: 'Trailers', href: '/trailers' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Wedding Photography', href: '/gallery?category=bride-groom' },
    { label: 'Wedding Cinematography', href: '/trailers?type=wedding' },
    { label: 'Engagement Sessions', href: '/gallery?category=engagement' },
    { label: 'Sweet Sixteen', href: '/gallery?category=sweet-sixteen' },
    { label: 'Photo Booth', href: 'https://queensphotobooth.com', external: true },
    { label: 'Headshots', href: '/gallery?category=headshots' },
    { label: 'Affiliates', href: '/affiliates' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300">
      {/* Main footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-6">
              <span className="font-serif text-xl font-medium tracking-tight text-white">
                Howard Beach
              </span>
              <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-gold-500">
                Studios
              </span>
            </Link>
            <p className="font-sans text-sm text-stone-400 leading-relaxed mb-6 font-light italic">
              {SITE_CONFIG.quote}
            </p>
            <p className="font-sans text-xs text-stone-500">
              {SITE_CONFIG.quoteAuthor}
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={SITE_CONFIG.socials.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-stone-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="Pinterest"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-stone-500 mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-stone-500 mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-1"
                    >
                      {link.label}
                      <span className="text-stone-600 text-xs">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-stone-500 mb-6">
              Visit Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
                <address className="not-italic font-sans text-sm text-stone-400 leading-relaxed">
                  135-05 Cross Bay Blvd<br />
                  Ozone Park, NY 11417
                </address>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold-500 shrink-0" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-gold-500 shrink-0" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200 break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-2xl border border-stone-800 bg-stone-900/50">
              <p className="font-sans text-xs text-stone-500 mb-2">Response time</p>
              <p className="font-sans text-sm text-white font-medium">Within 1 hour</p>
              <p className="font-sans text-xs text-stone-500 mt-1">During business hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-stone-600">
            © {new Date().getFullYear()} Howard Beach Studios. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="font-sans text-xs text-stone-600 hover:text-stone-400 transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="font-sans text-xs text-stone-600 hover:text-stone-400 transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
