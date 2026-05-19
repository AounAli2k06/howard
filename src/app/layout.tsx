import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { InquiryWidget } from '@/components/ui/InquiryWidget'
import { SITE_CONFIG } from '@/lib/constants'
import { LocalBusinessSchema } from '@/components/ui/Schema'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Best Wedding Photographer in New York City | Howard Beach Studios',
    template: '%s | Howard Beach Studios',
  },
  description:
    'Howard Beach Studios has over 15 years of professional experience in wedding photography across the New York City metro area — Queens, Brooklyn, Long Island, Bronx, Staten Island & Manhattan. Award-winning photography and cinematography.',
  keywords: [
    'wedding photographer nyc',
    'wedding photography queens ny',
    'brooklyn wedding photographers',
    'long island wedding photographer',
    'jericho terrace photographer',
    "russo's on the bay photographer",
    'sweet sixteen photographer ny',
    'engagement photographers new york city',
    'wedding cinematography nyc',
    'howard beach studios',
  ],
  authors: [{ name: 'Howard Beach Studios' }],
  creator: 'Howard Beach Studios',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: 'Best Wedding Photographer in New York City | Howard Beach Studios',
    description:
      'Over 15 years capturing love stories across NYC. Wedding photography, cinematography, engagements, sweet sixteens, and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Howard Beach Studios — NYC Wedding Photography',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Wedding Photographer in New York City | Howard Beach Studios',
    description: 'Over 15 years capturing love stories across NYC.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'r8yCVPDjcxUOSIEgM5KKQ5EqRF1WxyL4gS6BTrwhNfU',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FDFAF7',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-ivory-100 text-stone-900 font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <InquiryWidget />
        <LocalBusinessSchema />
      </body>
    </html>
  )
}
