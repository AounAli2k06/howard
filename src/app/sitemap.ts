import { MetadataRoute } from 'next'
import { SITE_CONFIG, BLOG_POSTS } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/gallery`, priority: 0.9, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/packages`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/contact`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/trailers`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/affiliates`, priority: 0.6, changeFrequency: 'monthly' as const },
    { url: `${baseUrl}/blog`, priority: 0.7, changeFrequency: 'weekly' as const },
  ]

  const blogPages = BLOG_POSTS.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
    lastModified: new Date(post.publishedAt),
  }))

  return [...staticPages, ...blogPages]
}
