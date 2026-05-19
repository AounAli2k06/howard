'use client'

import { useState } from 'react'
import { CheckCircle, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FormData {
  name: string
  email: string
  phone: string
  eventDate: string
  eventType: string
  venue: string
  message: string
}

interface FormErrors {
  [key: string]: string
}

const EVENT_TYPES = [
  'Wedding',
  'Engagement Session',
  'Sweet Sixteen',
  'Bar / Bat Mitzvah',
  'Communion',
  'Graduation',
  'Headshots / Portraits',
  'Other',
]

const inputClass = `w-full font-sans text-sm bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3
  text-stone-800 placeholder:text-stone-400
  focus:outline-none focus:border-gold-400 focus:bg-white
  transition-all duration-200`

const labelClass = `block font-sans text-xs font-medium text-stone-500 uppercase tracking-wider mb-2`

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name || data.name.trim().length < 2) errors.name = 'Name required'
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Valid email required'
  if (!data.eventType) errors.eventType = 'Please select an event type'
  if (!data.message || data.message.trim().length < 10) errors.message = 'Please write at least a sentence'
  return errors
}

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', eventDate: '', eventType: '', venue: '', message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    setServerError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSubmitted(true)
        setForm({ name: '', email: '', phone: '', eventDate: '', eventType: '', venue: '', message: '' })
      } else {
        const json = await res.json()
        setServerError(json.error ?? 'Something went wrong.')
      }
    } catch {
      setServerError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center py-12">
          <CheckCircle size={48} className="text-gold-500 mb-4" />
          <h3 className="font-serif text-2xl font-light text-stone-900 mb-3">Message received!</h3>
          <p className="font-sans text-sm text-stone-500 leading-relaxed max-w-sm">
            We'll be in touch within 1 hour during business hours. Check your inbox for a confirmation.
          </p>
          <button onClick={() => setSubmitted(false)}
            className="mt-8 font-sans text-sm text-gold-600 hover:text-gold-500 underline underline-offset-2 transition-colors duration-200">
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input type="text" value={form.name} onChange={set('name')} placeholder="Your full name" className={inputClass} />
              {errors.name && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className={labelClass}>Email *</label>
              <input type="email" value={form.email} onChange={set('email')} placeholder="your@email.com" className={inputClass} />
              {errors.email && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Phone</label>
              <input type="tel" value={form.phone} onChange={set('phone')} placeholder="Your phone number" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Event Date</label>
              <input type="date" value={form.eventDate} onChange={set('eventDate')} className={inputClass} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Event Type *</label>
              <select value={form.eventType} onChange={set('eventType')} className={inputClass}>
                <option value="">Select event type...</option>
                {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.eventType && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.eventType}</p>}
            </div>
            <div>
              <label className={labelClass}>Venue (if known)</label>
              <input type="text" value={form.venue} onChange={set('venue')} placeholder="Venue name or location" className={inputClass} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Message *</label>
            <textarea value={form.message} onChange={set('message')}
              placeholder="Tell us about your vision, any special requests, or questions you have..."
              rows={5} className={`${inputClass} resize-none`} />
            {errors.message && <p className="mt-1.5 font-sans text-xs text-red-500">{errors.message}</p>}
          </div>
          {serverError && (
            <p className="font-sans text-sm text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{serverError}</p>
          )}
          <button type="submit" disabled={loading}
            className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </span>
            ) : (
              <span className="flex items-center gap-2"><Send size={15} />Send Message</span>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
