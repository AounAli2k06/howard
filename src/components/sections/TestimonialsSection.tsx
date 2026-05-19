'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { TESTIMONIALS } from '@/lib/constants'

export function TestimonialsSection() {
  const [reviews, setReviews] = useState(TESTIMONIALS)
  const [current, setCurrent] = useState(0)

  // Load approved reviews from Supabase — merge with static fallback
  useEffect(() => {
    fetch('/api/reviews')
      .then(r => r.json())
      .then(({ reviews: dbReviews }) => {
        if (dbReviews && dbReviews.length > 0) {
          setReviews(dbReviews.map((r: any) => ({
            id:        r.id,
            name:      r.name,
            location:  r.location,
            rating:    r.rating,
            body:      r.body,
            eventType: r.event_type,
            approved:  true,
            createdAt: r.created_at,
          })))
        }
      })
      .catch(() => {}) // silently keep static fallback on error
  }, [])

  const prev = () => setCurrent(c => c === 0 ? reviews.length - 1 : c - 1)
  const next = () => setCurrent(c => c === reviews.length - 1 ? 0 : c + 1)

  return (
    <section className="section bg-ivory-200/60">
      <div className="container-custom">
        <Reveal className="text-center mb-16">
          <p className="label-sm mb-4">Love Notes</p>
          <h2 className="heading-lg">Words from our couples</h2>
        </Reveal>

        {/* Desktop: 3 columns */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {reviews.slice(0, 3).map((review, i) => (
            <Reveal key={review.id} delay={i * 0.1}>
              <div className="bg-white border border-[#E7DDD2] rounded-3xl p-8 h-full flex flex-col">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="font-serif text-lg font-light text-stone-700 leading-relaxed flex-1 italic">
                  "{review.body}"
                </blockquote>
                <div className="mt-6 pt-6 border-t border-[#F0EBE3]">
                  <p className="font-sans text-sm font-semibold text-stone-900">{review.name}</p>
                  <p className="font-sans text-xs text-stone-400 uppercase tracking-wider mt-0.5">{review.location}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden relative">
          <AnimatePresence mode="wait">
            <motion.div key={current}
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#E7DDD2] rounded-3xl p-8">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <blockquote className="font-serif text-xl font-light text-stone-700 leading-relaxed italic">
                "{reviews[current].body}"
              </blockquote>
              <div className="mt-6 pt-6 border-t border-[#F0EBE3]">
                <p className="font-sans text-sm font-semibold text-stone-900">{reviews[current].name}</p>
                <p className="font-sans text-xs text-stone-400 uppercase tracking-wider mt-0.5">{reviews[current].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-[#E7DDD2] flex items-center justify-center text-stone-400 hover:text-stone-900 hover:border-stone-300 transition-all duration-200">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${i === current ? 'w-6 h-1.5 bg-gold-500' : 'w-1.5 h-1.5 bg-stone-300'}`} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-[#E7DDD2] flex items-center justify-center text-stone-400 hover:text-stone-900 hover:border-stone-300 transition-all duration-200">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="flex items-center justify-center gap-3 mt-12">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-gold-400 text-gold-400" />)}
            </div>
            <p className="font-sans text-sm text-stone-500">
              <span className="font-semibold text-stone-800">4.9</span> out of 5 · 54 reviews on Google
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
