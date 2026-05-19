'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Send, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData { email: string; eventDate: string; eventType: string; message: string }
interface FormErrors { [k: string]: string }

const EVENT_TYPES = ['Wedding','Engagement Session','Sweet Sixteen','Bar / Bat Mitzvah','Communion','Graduation','Headshots / Portraits','Other']

function validate(d: FormData): FormErrors {
  const e: FormErrors = {}
  if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = 'Valid email required'
  if (!d.eventDate) e.eventDate = 'Event date required'
  if (!d.eventType) e.eventType = 'Event type required'
  if (!d.message || d.message.trim().length < 10) e.message = 'Please write a little more'
  return e
}

export function InquiryWidget() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<FormData>({ email: '', eventDate: '', eventType: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})

  const set = (f: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [f]: e.target.value }))
    if (errors[f]) setErrors(p => { const n = { ...p }; delete n[f]; return n })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await fetch('/api/inquire', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) {
        setSubmitted(true)
        setTimeout(() => { setSubmitted(false); setOpen(false); setForm({ email: '', eventDate: '', eventType: '', message: '' }) }, 4000)
      }
    } catch { } finally { setLoading(false) }
  }

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setOpen(true)}
        className={cn('fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-stone-900 text-white font-sans text-sm font-medium px-5 py-3.5 rounded-full shadow-large hover:bg-stone-800 hover:-translate-y-0.5 transition-all duration-300', open && 'hidden')}
      >
        <Sparkles size={15} className="text-gold-400" />
        Ask About Availability
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-stone-950/40 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white rounded-3xl shadow-large overflow-hidden"
            >
              <div className="bg-stone-900 px-6 py-5 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={14} className="text-gold-400" />
                    <span className="font-sans text-xs font-semibold text-gold-400 uppercase tracking-wider">AI-Powered · Responds in &lt;1hr</span>
                  </div>
                  <p className="font-serif text-lg font-light text-white">Check Availability</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-stone-400 hover:text-white transition-colors duration-200 mt-0.5"><X size={18} /></button>
              </div>
              <div className="p-6">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center text-center py-6">
                      <CheckCircle size={40} className="text-gold-500 mb-3" />
                      <p className="font-serif text-xl font-light text-stone-900 mb-2">We'll be in touch!</p>
                      <p className="font-sans text-sm text-stone-500 leading-relaxed">Your inquiry has been received. We'll respond within 1 hour during business hours.</p>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={onSubmit} className="space-y-4" noValidate>
                      <div>
                        <input type="email" value={form.email} onChange={set('email')} placeholder="Your email address"
                          className="w-full font-sans text-sm bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-gold-400 transition-colors duration-200" />
                        {errors.email && <p className="mt-1 font-sans text-xs text-red-500">{errors.email}</p>}
                      </div>
                      <div>
                        <input type="date" value={form.eventDate} onChange={set('eventDate')}
                          className="w-full font-sans text-sm bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:border-gold-400 transition-colors duration-200" />
                        {errors.eventDate && <p className="mt-1 font-sans text-xs text-red-500">{errors.eventDate}</p>}
                      </div>
                      <div>
                        <select value={form.eventType} onChange={set('eventType')}
                          className="w-full font-sans text-sm bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:border-gold-400 transition-colors duration-200">
                          <option value="">Event type...</option>
                          {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        {errors.eventType && <p className="mt-1 font-sans text-xs text-red-500">{errors.eventType}</p>}
                      </div>
                      <div>
                        <textarea value={form.message} onChange={set('message')} placeholder="Tell us about your vision..." rows={3}
                          className="w-full font-sans text-sm bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-gold-400 transition-colors duration-200 resize-none" />
                        {errors.message && <p className="mt-1 font-sans text-xs text-red-500">{errors.message}</p>}
                      </div>
                      <button type="submit" disabled={loading}
                        className="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                        {loading ? (
                          <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</span>
                        ) : (
                          <span className="flex items-center gap-2"><Send size={14} />Send Inquiry</span>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
