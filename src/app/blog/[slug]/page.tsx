import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { BLOG_POSTS } from '@/lib/constants'
import { formatDate } from '@/lib/utils'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find(p => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.coverImage] },
  }
}

// Placeholder content for each blog post
const BLOG_CONTENT: Record<string, string> = {
  'wedding-photography-ideas': `
    <p>Embarking on the journey of marriage is a joyous occasion, and what better way to cherish the memories than with exceptional wedding photography? Whether you're planning an intimate ceremony or a grand celebration, the right photography can transform your special day into timeless art.</p>
    <h2>Capture the Details</h2>
    <p>The little things matter most — the rings, the bouquet, the handwritten vows. A skilled photographer knows to capture these details before the ceremony begins, when the light is perfect and everything is still pristine.</p>
    <h2>Golden Hour Portraits</h2>
    <p>The hour before sunset casts a magical, warm light that makes every couple look like they're in a dream. If your schedule allows, stepping outside with your photographer during golden hour will produce some of the most breathtaking portraits of your entire day.</p>
    <h2>Candid Moments</h2>
    <p>Some of the most memorable wedding photos are the ones nobody planned — a laugh shared between bridesmaids, a father's tear, a flower girl looking lost and confused. These candid moments tell the real story of your day.</p>
    <h2>First Look</h2>
    <p>A private first look — where the couple sees each other before the ceremony — has become increasingly popular, and for good reason. The raw, unfiltered emotion captured in those first seconds is often the most powerful image of the entire wedding.</p>
  `,
  'choosing-perfect-wedding-photographer-new-york': `
    <p>Your wedding day is one of the most cherished moments of your life. The photographs taken will become heirlooms passed down through generations. Choosing the right photographer in New York City is one of the most important decisions you'll make.</p>
    <h2>Define Your Style</h2>
    <p>Before you start reaching out to photographers, spend some time thinking about the style you want. Do you prefer editorial, moody images? Light and airy? Classic and timeless? Documentary-style storytelling? Each photographer has a signature look.</p>
    <h2>Review Full Galleries</h2>
    <p>Any photographer can show you their 20 best images. Ask to see complete galleries from two or three weddings. This reveals consistency, how they handle different lighting situations, and whether the quality holds up from ceremony through reception.</p>
    <h2>Meet In Person</h2>
    <p>You'll be spending one of the most emotional days of your life with this person. Chemistry matters. Schedule a consultation — in person or on video — and pay attention to how you feel. Are they warm? Do they listen? Do they get excited about your vision?</p>
  `,
}

export default function BlogPostPage({ params }: Props) {
  const post = BLOG_POSTS.find(p => p.slug === params.slug)
  if (!post) notFound()

  const content = BLOG_CONTENT[post.slug] ?? `<p>${post.excerpt}</p><p>Full article coming soon. In the meantime, feel free to <a href="/contact" style="color:#C9A96E">contact us</a> with any questions.</p>`
  const currentIndex = BLOG_POSTS.findIndex(p => p.slug === params.slug)
  const prev = BLOG_POSTS[currentIndex - 1]
  const next = BLOG_POSTS[currentIndex + 1]

  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Hero image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-stone-950/50" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-12">
            <Reveal>
              <span className="inline-block font-sans text-xs font-semibold text-gold-300 uppercase tracking-wider mb-3">
                {post.category}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-white leading-tight max-w-3xl">
                {post.title}
              </h1>
              <p className="mt-3 font-sans text-sm text-white/60">{formatDate(post.publishedAt)}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Article content */}
      <div className="section">
        <div className="container-custom max-w-3xl">
          <Reveal>
            <Link href="/blog" className="inline-flex items-center gap-2 font-sans text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200 mb-10">
              <ArrowLeft size={14} /> Back to Journal
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              className="prose prose-stone prose-lg max-w-none
                [&>p]:font-sans [&>p]:text-stone-600 [&>p]:leading-relaxed [&>p]:mb-5
                [&>h2]:font-serif [&>h2]:font-light [&>h2]:text-stone-900 [&>h2]:text-2xl [&>h2]:mt-10 [&>h2]:mb-4
                [&>a]:text-gold-600 [&>a]:underline"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </Reveal>

          {/* Tags */}
          <Reveal delay={0.2} className="flex flex-wrap gap-2 mt-10 pt-10 border-t border-[#E7DDD2]">
            {post.tags.map(tag => (
              <span key={tag} className="font-sans text-xs text-stone-500 border border-[#E7DDD2] rounded-full px-3 py-1">
                #{tag}
              </span>
            ))}
          </Reveal>

          {/* Prev / Next */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#E7DDD2]">
            {prev ? (
              <Link href={`/blog/${prev.slug}`} className="group flex items-center gap-2 font-sans text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-200" />
                <span className="line-clamp-1 max-w-[200px]">{prev.title}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/blog/${next.slug}`} className="group flex items-center gap-2 font-sans text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200 text-right">
                <span className="line-clamp-1 max-w-[200px]">{next.title}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="section-sm bg-ivory-300/50 border-t border-[#E7DDD2]">
        <div className="container-custom text-center">
          <p className="label-sm mb-3">Ready to book?</p>
          <h3 className="heading-sm mb-6">Let's capture your story</h3>
          <Link href="/contact" className="btn-primary">Get in Touch <ArrowRight size={15} /></Link>
        </div>
      </div>
    </div>
  )
}
