import type { NavItem, Package, Review } from '@/types'

// ============================================================
// SITE CONSTANTS — All real data from howardbeachstudios.com
// ============================================================

export const SITE_CONFIG = {
  name: 'Howard Beach Studios',
  tagline: 'NYC Wedding Photography & Cinematography',
  quote: '"Life is not measured by the number of breaths we take, but by the moments that take our breath away."',
  quoteAuthor: '— Author Unknown',
  address: '135-05 Cross Bay Blvd, Ozone Park, NY 11417',
  phone: '718.755.6857',
  phoneHref: 'tel:+7187556857',
  email: 'howardbeachstudios@yahoo.com',
  emailHref: 'mailto:howardbeachstudios@yahoo.com',
  url: 'https://www.howardbeachstudios.com',
  socials: {
    facebook: 'https://www.facebook.com/howardbeachstudios',
    instagram: 'https://www.instagram.com/howardbeachstudios',
    pinterest: 'https://www.pinterest.com/Ozoneparkstudio/',
    instagramHandle: '@howardbeachstudios',
  },
  photoBooth: 'https://queensphotobooth.com',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.019942418244!2d-73.8450519850968!3d40.67352954790605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2677a03e7fb69%3A0x3816ab6f1fc18b2e!2sHoward%20Beach%20Studios!5e0!3m2!1sen!2s!4v1587970010482!5m2!1sen!2s',
}

export const STATS = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 500, suffix: '+', label: 'Weddings Captured' },
  { value: 4.9, suffix: '★', label: 'Google Rating' },
  { value: 54, suffix: '+', label: 'Five-Star Reviews' },
]

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Galleries',
    href: '/gallery',
    children: [
      {
        label: 'Wedding',
        href: '/gallery',
        children: [
          { label: 'Preparation', href: '/gallery?category=preparation' },
          { label: 'Bride & Groom', href: '/gallery?category=bride-groom' },
          { label: 'Ceremony', href: '/gallery?category=ceremony' },
          { label: 'Wedding Party', href: '/gallery?category=wedding-party' },
          { label: 'Reception', href: '/gallery?category=reception' },
          { label: 'First Look', href: '/gallery?category=first-look' },
          { label: 'Fun', href: '/gallery?category=fun' },
        ],
      },
      { label: 'Engagement', href: '/gallery?category=engagement' },
      { label: 'Sweet Sixteen', href: '/gallery?category=sweet-sixteen' },
      { label: 'Communion', href: '/gallery?category=communion' },
      { label: 'Headshots', href: '/gallery?category=headshots' },
      { label: 'Graduation', href: '/gallery?category=graduation' },
    ],
  },
  {
    label: 'Trailers',
    href: '/trailers',
    children: [
      { label: 'Wedding Trailers', href: '/trailers?type=wedding' },
      { label: 'Sweet Sixteen Trailers', href: '/trailers?type=sweet-sixteen' },
    ],
  },
  { label: 'Packages', href: '/packages' },
  { label: 'Photo Booth', href: 'https://queensphotobooth.com', external: true },
  { label: 'Affiliates', href: '/affiliates' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const PACKAGES: Package[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: '$1,800',
    description: 'Perfect for intimate ceremonies and smaller celebrations.',
    features: [
      '1 Professional Photographer',
      '6 Hours of Coverage',
      '300+ Edited High-Res Images',
      'Private Online Gallery',
      'Full Print Release',
      'Digital Download',
    ],
    highlighted: false,
    order: 1,
  },
  {
    id: 'signature',
    name: 'Signature',
    price: '$2,800',
    description: 'Our most popular package — complete coverage for your perfect day.',
    features: [
      '2 Professional Photographers',
      '8 Hours of Coverage',
      '500+ Edited High-Res Images',
      'Private Online Gallery',
      'Engagement Session',
      'Hand-bound Wedding Album',
      'Full Print Release',
    ],
    highlighted: true,
    order: 2,
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    price: '$3,800',
    description: 'The full experience — stunning photos and a cinematic wedding film.',
    features: [
      '2 Photographers + 1 Videographer',
      'Full Day Coverage',
      '600+ Edited High-Res Images',
      'Cinematic Trailer (3–5 min)',
      'Full-length Wedding Film',
      'Premium Heirloom Album',
      'Same-day Teaser Clip',
    ],
    highlighted: false,
    order: 3,
  },
]

export const TESTIMONIALS: Review[] = [
  {
    id: '1',
    name: 'Maria & Anthony',
    location: 'Queens, NY',
    rating: 5,
    body: 'Howard Beach Studios captured our wedding day better than we could have ever imagined. Every photo tells a story. We cried when we saw the gallery — absolutely breathtaking work.',
    eventType: 'Wedding',
    approved: true,
    createdAt: '2024-06-15',
  },
  {
    id: '2',
    name: 'Jessica & Michael',
    location: 'Brooklyn, NY',
    rating: 5,
    body: 'Professionalism at its finest. They blended into our day and the results were absolutely stunning. The cinematography trailer made my parents cry — in the best way possible.',
    eventType: 'Wedding',
    approved: true,
    createdAt: '2024-05-20',
  },
  {
    id: '3',
    name: 'Priya & James',
    location: 'Long Island, NY',
    rating: 5,
    body: 'Worth every penny. They captured moments we didn\'t even know were happening. Truly gifted storytellers. Our album is something we\'ll treasure for generations.',
    eventType: 'Wedding',
    approved: true,
    createdAt: '2024-04-10',
  },
  {
    id: '4',
    name: 'Sofia & David',
    location: 'Staten Island, NY',
    rating: 5,
    body: 'From our engagement shoot at Brooklyn Bridge to our reception at Russo\'s on the Bay, they were incredible. Fast delivery, gorgeous edits. Could not recommend more highly.',
    eventType: 'Wedding',
    approved: true,
    createdAt: '2024-03-08',
  },
  {
    id: '5',
    name: 'Lena & Carlos',
    location: 'Manhattan, NY',
    rating: 5,
    body: 'We booked the Cinematic package and we watch our wedding film every single anniversary. It\'s the best money we spent on our entire wedding. Absolutely priceless.',
    eventType: 'Wedding',
    approved: true,
    createdAt: '2024-02-14',
  },
]

export const SERVICES = [
  {
    icon: 'Camera',
    title: 'Wedding Photography',
    description: 'From preparation to reception, every emotion beautifully documented with a photojournalistic eye.',
    href: '/gallery?category=bride-groom',
  },
  {
    icon: 'Film',
    title: 'Wedding Cinematography',
    description: 'Cinematic trailers and full-length films that let you relive your day forever.',
    href: '/trailers?type=wedding',
  },
  {
    icon: 'Heart',
    title: 'Engagement Sessions',
    description: 'Romantic pre-wedding portraits at your favorite NYC spots — Brooklyn Bridge, botanical gardens, and beyond.',
    href: '/gallery?category=engagement',
  },
  {
    icon: 'Sparkles',
    title: 'Sweet Sixteen',
    description: 'Glamorous, fun, and unforgettable milestone coverage for your most special birthday.',
    href: '/gallery?category=sweet-sixteen',
  },
  {
    icon: 'Star',
    title: 'Bar & Bat Mitzvahs',
    description: 'Capturing your family\'s proudest milestone moments with care and artistry.',
    href: '/gallery',
  },
  {
    icon: 'User',
    title: 'Headshots & Portraits',
    description: 'Professional studio and outdoor portrait sessions for individuals and corporate clients.',
    href: '/gallery?category=headshots',
  },
]

export const LOCATIONS = [
  'Queens',
  'Brooklyn',
  'Manhattan',
  'Bronx',
  'Staten Island',
  'Long Island',
  'Jericho Terrace',
  "Russo's on the Bay",
  'Brooklyn Botanical Gardens',
  'Queens Botanical Gardens',
  'Brooklyn Bridge',
  'Ozone Park',
  'Howard Beach',
  'Richmond Hill',
]

export const FAQ_ITEMS = [
  {
    question: 'Do you travel outside NYC?',
    answer: 'Absolutely. We cover all of the NYC metro area including Long Island, New Jersey, and Connecticut. For destinations further afield, travel fees may apply — just ask us on your consultation call.',
  },
  {
    question: 'How long until we receive our photos?',
    answer: 'Your fully edited gallery will be delivered within 4–6 weeks after your wedding date. We never rush the editing process — every image is individually refined to ensure perfection.',
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes. We require a 50% deposit to secure your date, with the remaining balance due 30 days before your event. We can also arrange custom payment schedules — just let us know your situation.',
  },
  {
    question: 'What happens if it rains on our wedding day?',
    answer: 'Rain doesn\'t stop us — and honestly, some of the most dramatic and beautiful wedding photos happen in the rain. We come prepared for all weather and will work with you to make the most of any conditions.',
  },
  {
    question: 'Can we customize a package?',
    answer: 'Absolutely. Our packages are starting points, not limits. We can add hours, extra shooters, albums, engagement sessions, or a videographer to any package. Get in touch and we\'ll build something that\'s perfect for your specific day.',
  },
  {
    question: 'How do we secure our date?',
    answer: 'Dates are held with a signed contract and a 50% deposit. We\'d recommend reaching out at least 6–12 months before your wedding — popular dates fill up fast in NYC.',
  },
]

export const AFFILIATE_VENUES = [
  {
    name: "Russo's on the Bay",
    location: 'Howard Beach, Queens',
    description: 'One of New York\'s premier waterfront banquet venues, where we have documented hundreds of stunning receptions.',
    url: 'https://www.russosonthebay.com',
  },
  {
    name: 'Jericho Terrace',
    location: 'Mineola, Long Island',
    description: 'An elegant Long Island venue with beautiful gardens and grand ballrooms — a favorite for our clients.',
    url: '#',
  },
  {
    name: 'Brooklyn Botanical Gardens',
    location: 'Brooklyn, NY',
    description: 'A breathtaking natural backdrop for engagement sessions and intimate ceremonies.',
    url: 'https://www.bbg.org',
  },
  {
    name: 'Queens Botanical Gardens',
    location: 'Flushing, Queens',
    description: 'Beautiful gardens right in our home borough — a peaceful and gorgeous location for portraits.',
    url: 'https://queensbotanical.org',
  },
]

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'Wedding Photography Ideas: Enhance Your Big Day with Creative Shots',
    slug: 'wedding-photography-ideas',
    excerpt: 'Embarking on the journey of marriage is a joyous occasion, and what better way to cherish the memories than with exceptional wedding photography?',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2023/12/anthony-tran-RpfnNSs_JsE-unsplash.jpg',
    category: 'Wedding Tips',
    tags: ['wedding photography', 'brooklyn', 'queens'],
    publishedAt: '2026-04-28',
  },
  {
    id: '2',
    title: 'Choosing the Perfect Wedding Photographer in New York',
    slug: 'choosing-perfect-wedding-photographer-new-york',
    excerpt: 'Your wedding day is one of the most cherished moments of your life. Here\'s everything you need to know about choosing the right photographer.',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2020/02/HBS4698-scaled.jpg',
    category: 'Wedding Tips',
    tags: ['wedding photographer', 'new york', 'brooklyn'],
    publishedAt: '2026-04-15',
  },
  {
    id: '3',
    title: 'Hidden Gem Locations for Engagement Shoots Around New York',
    slug: 'hidden-gem-engagement-locations-new-york',
    excerpt: 'New York City offers endless possibilities for engagement photography, but the most meaningful photos often happen away from the crowds.',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2023/01/3-1.jpeg',
    category: 'Engagement Ideas',
    tags: ['engagement', 'nyc locations', 'photography'],
    publishedAt: '2026-03-19',
  },
  {
    id: '4',
    title: 'The Rise of Documentary-Style Photography in Weddings',
    slug: 'documentary-style-wedding-photography',
    excerpt: 'Wedding photography is changing — and couples are loving it. More modern couples are moving away from stiff, posed shots and embracing authentic moments.',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2023/01/7.jpeg',
    category: 'Behind the Scenes',
    tags: ['documentary', 'photojournalism', 'style'],
    publishedAt: '2026-01-26',
  },
  {
    id: '5',
    title: 'Modern vs. Classic: Wedding Photography Styles in Brooklyn',
    slug: 'modern-vs-classic-wedding-photography-brooklyn',
    excerpt: 'Brooklyn has become one of NYC\'s most sought-after wedding destinations. Here\'s how to choose the right photography style for your Brooklyn venue.',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2020/10/homepage2023020301.jpeg',
    category: 'NYC Venues',
    tags: ['brooklyn', 'wedding style', 'venues'],
    publishedAt: '2025-12-27',
  },
  {
    id: '6',
    title: 'Indoor vs. Outdoor Sweet Sixteen Photography: What Works Best?',
    slug: 'indoor-vs-outdoor-sweet-sixteen-photography',
    excerpt: 'Choosing between indoor and outdoor sweet sixteen photography depends on your vision, venue, and the overall vibe of the celebration.',
    coverImage: 'https://www.howardbeachstudios.com/wp-content/uploads/2021/04/HBS7729-scaled-1.jpg',
    category: 'Sweet Sixteen',
    tags: ['sweet sixteen', 'photography', 'venue'],
    publishedAt: '2025-12-24',
  },
]
