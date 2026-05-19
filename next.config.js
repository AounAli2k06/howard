/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.howardbeachstudios.com',
      },
      {
        protocol: 'https',
        hostname: 'howardbeachstudios.com',
      },
      {
        protocol: 'https',
        hostname: 'i0.wp.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://maps.googleapis.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https: http:",
              "connect-src 'self' https://*.supabase.co https://api.resend.com https://api.cloudinary.com",
              "frame-src https://www.google.com",
              "media-src 'self' https:",
            ].join('; '),
          },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate' },
        ],
      },
    ]
  },

  async redirects() {
    return [
      { source: '/preperation', destination: '/gallery?category=preparation', permanent: true },
      { source: '/bride-groom', destination: '/gallery?category=bride-groom', permanent: true },
      { source: '/ceremony', destination: '/gallery?category=ceremony', permanent: true },
      { source: '/reception', destination: '/gallery?category=reception', permanent: true },
      { source: '/first-look', destination: '/gallery?category=first-look', permanent: true },
      { source: '/fun', destination: '/gallery?category=fun', permanent: true },
      { source: '/engagement-photography', destination: '/gallery?category=engagement', permanent: true },
      { source: '/sweet-sixteen-2', destination: '/gallery?category=sweet-sixteen', permanent: true },
      { source: '/communion', destination: '/gallery?category=communion', permanent: true },
      { source: '/head-shot', destination: '/gallery?category=headshots', permanent: true },
      { source: '/graduation', destination: '/gallery?category=graduation', permanent: true },
    ]
  },

  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
}

module.exports = nextConfig
