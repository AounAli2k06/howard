'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

interface FaqItem {
  question: string
  answer: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="divide-y divide-[#E7DDD2]">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex items-center justify-between w-full py-5 text-left gap-4 group"
          >
            <span className="font-sans text-sm font-medium text-stone-800 group-hover:text-stone-900 transition-colors duration-200 leading-snug">
              {item.question}
            </span>
            <span className="shrink-0 w-6 h-6 rounded-full border border-[#E7DDD2] flex items-center justify-center text-stone-400 group-hover:border-gold-400 group-hover:text-gold-500 transition-all duration-200">
              {open === i ? <Minus size={12} /> : <Plus size={12} />}
            </span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="pb-5 font-sans text-sm text-stone-500 leading-relaxed">
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
