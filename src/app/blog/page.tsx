import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '@/components/animations/Reveal'
import { BLOG_POSTS } from '@/lib/constants'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog — Wedding Photography Tips & Stories',
  description:
    'Wedding photography ideas, NYC venue guides, engagement inspiration, and behind-the-scenes stories from Howard Beach Studios.',
}

const CATEGORIES = ['All', 'Wedding Tips', 'NYC Venues', 'Engagement Ideas', 'Behind the Scenes', 'Sweet Sixteen']

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Header */}
      <div className="pt-32 pb-16 bg-ivory-200/50 border-b border-[#E7DDD2]">
        <div className="container-custom text-center">
          <Reveal>
            <p className="label-sm mb-4">The Journal</p>
            <h1 className="heading-xl mb-4">Stories & inspiration</h1>
            <p className="font-sans text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Wedding photography tips, NYC venue guides, engagement ideas, and behind-the-scenes stories.
            </p>
          </Reveal>

          {/* Category filters */}
          <Reveal delay={0.1} className="flex flex-wrap justify-center gap-2 mt-8">
            {CATEGORIES.map((cat, i) => (
              <span
                key={cat}
                className={`font-sans text-xs font-medium px-5 py-2.5 rounded-full border transition-all duration-200 cursor-pointer ${
                  i === 0
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'text-stone-500 border-[#E7DDD2] hover:border-stone-400 hover:text-stone-800'
                }`}
              >
                {cat}
              </span>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Posts grid */}
      <div className="section">
        <div className="container-custom">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.id}>
                <article className="group bg-white border border-[#E7DDD2] rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-medium transition-all duration-500 ease-out-expo">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-sans text-[10px] font-semibold text-gold-600 uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="font-sans text-xs text-stone-400">
                        {formatDate(post.publishedAt)}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-light text-stone-900 leading-snug mb-3 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="font-sans text-sm text-stone-500 leading-relaxed line-clamp-2 mb-5">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-stone-700 hover:text-gold-600 transition-colors duration-200 group/link"
                    >
                      Read More
                      <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform duration-200" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </div>
  )
}
