'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Trash2, Check, X, LogOut, Images, Star, Package, RefreshCw, AlertCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase'
import { cn } from '@/lib/utils'

type Tab = 'gallery' | 'reviews' | 'packages'

const CATEGORIES = [
  { value: 'bride-groom',   label: 'Bride & Groom' },
  { value: 'ceremony',      label: 'Ceremony' },
  { value: 'reception',     label: 'Reception' },
  { value: 'wedding-party', label: 'Wedding Party' },
  { value: 'first-look',    label: 'First Look' },
  { value: 'preparation',   label: 'Preparation' },
  { value: 'fun',           label: 'Fun' },
  { value: 'engagement',    label: 'Engagement' },
  { value: 'sweet-sixteen', label: 'Sweet Sixteen' },
  { value: 'communion',     label: 'Communion' },
  { value: 'headshots',     label: 'Headshots' },
  { value: 'graduation',    label: 'Graduation' },
]

// ── Root: Auth Gate ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed]   = useState(false)
  const [checking, setChecking] = useState(true)
  const [tab, setTab]         = useState<Tab>('gallery')
  const supabase              = createClient()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuthed(!!data.session)
      setChecking(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setAuthed(!!session)
    })
    return () => subscription.unsubscribe()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    setAuthed(false)
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!authed) return <LoginScreen onAuth={() => setAuthed(true)} />

  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Admin navbar */}
      <div className="bg-stone-950 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-serif text-white text-lg font-light">Howard Beach Studios</p>
            <p className="font-sans text-xs text-stone-500 tracking-wider">Admin Panel</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-emerald-950/50 border border-emerald-800/50 rounded-full px-3 py-1.5">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="font-sans text-xs text-emerald-400">Supabase Connected</span>
            </div>
            <button onClick={logout} className="flex items-center gap-2 font-sans text-sm text-stone-400 hover:text-white transition-colors duration-200">
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Tab nav */}
      <div className="bg-white border-b border-[#E7DDD2]">
        <div className="max-w-7xl mx-auto px-6 flex gap-1">
          {([
            { id: 'gallery',  label: 'Gallery',  icon: Images  },
            { id: 'reviews',  label: 'Reviews',  icon: Star    },
            { id: 'packages', label: 'Packages', icon: Package },
          ] as const).map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={cn('flex items-center gap-2 px-5 py-4 font-sans text-sm font-medium border-b-2 transition-colors duration-200',
                tab === id ? 'border-gold-500 text-gold-600' : 'border-transparent text-stone-500 hover:text-stone-900')}>
              <Icon size={15} />{label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {tab === 'gallery'  && <GalleryTab />}
        {tab === 'reviews'  && <ReviewsTab />}
        {tab === 'packages' && <PackagesTab />}
      </div>
    </div>
  )
}

// ── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onAuth }: { onAuth: () => void }) {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const supabase = createClient()

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false) }
    else onAuth()
  }

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-serif text-2xl font-light text-white mb-1">Howard Beach Studios</p>
          <p className="font-sans text-xs text-stone-500 uppercase tracking-[0.2em]">Admin Panel</p>
        </div>
        <form onSubmit={login} className="bg-stone-900 border border-stone-800 rounded-3xl p-8 space-y-4">
          <div>
            <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-2">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              placeholder="admin@howardbeachstudios.com"
              className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder:text-stone-600 focus:outline-none focus:border-gold-500 transition-colors duration-200" />
          </div>
          <div>
            <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-2">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              placeholder="••••••••"
              className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder:text-stone-600 focus:outline-none focus:border-gold-500 transition-colors duration-200" />
          </div>
          {error && (
            <div className="flex items-center gap-2 text-red-400 bg-red-950/30 border border-red-900/50 rounded-xl px-4 py-3">
              <AlertCircle size={14} />
              <span className="font-sans text-xs">{error}</span>
            </div>
          )}
          <button type="submit" disabled={loading}
            className="w-full bg-gold-500 hover:bg-gold-400 text-white font-sans font-medium text-sm py-3.5 rounded-xl transition-colors duration-200 disabled:opacity-60">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  )
}

// ── Gallery Tab ───────────────────────────────────────────────────────────────
function GalleryTab() {
  const [images,   setImages]   = useState<any[]>([])
  const [loading,  setLoading]  = useState(true)
  const [uploading,setUploading]= useState(false)
  const [progress, setProgress] = useState('')
  const [category, setCategory] = useState('ceremony')
  const [alt,      setAlt]      = useState('')
  const [error,    setError]    = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchImages = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setImages(data ?? [])
    } catch (e: any) {
      setError(e.message ?? 'Failed to load images')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchImages() }, [fetchImages])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    setUploading(true)
    setError('')

    for (let i = 0; i < files.length; i++) {
      setProgress(`Uploading ${i + 1} of ${files.length}: ${files[i].name}`)
      const fd = new FormData()
      fd.append('file',     files[i])
      fd.append('category', category)
      fd.append('alt',      alt || files[i].name.replace(/\.[^/.]+$/, ''))
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: fd })
        if (!res.ok) {
          const json = await res.json()
          throw new Error(json.error ?? 'Upload failed')
        }
      } catch (e: any) {
        setError(`Failed: ${files[i].name} — ${e.message}`)
      }
    }

    setUploading(false)
    setProgress('')
    if (fileRef.current) fileRef.current.value = ''
    fetchImages()
  }

  const deleteImage = async (id: string, publicId: string) => {
    if (!confirm('Delete this image permanently? This cannot be undone.')) return
    const supabase = createClient()
    const { error } = await supabase.from('gallery_images').delete().eq('id', id)
    if (error) { setError(error.message); return }
    setImages(prev => prev.filter(img => img.id !== id))
  }

  return (
    <div>
      {/* Upload section */}
      <div className="bg-white border border-[#E7DDD2] rounded-3xl p-8 mb-8">
        <h2 className="font-serif text-2xl font-light text-stone-900 mb-6">Upload Images to Cloudinary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-2">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="w-full bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 font-sans text-sm text-stone-800 focus:outline-none focus:border-gold-400">
              {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-2">Alt Text (for SEO)</label>
            <input type="text" value={alt} onChange={e => setAlt(e.target.value)}
              placeholder="e.g. Wedding couple at Brooklyn Bridge at sunset"
              className="w-full bg-ivory-100 border border-[#E7DDD2] rounded-xl px-4 py-3 font-sans text-sm text-stone-800 focus:outline-none focus:border-gold-400" />
          </div>
        </div>

        <label className={cn(
          'flex flex-col items-center justify-center w-full h-36 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200',
          uploading ? 'border-gold-400 bg-gold-50/30' : 'border-[#E7DDD2] hover:border-gold-400 hover:bg-ivory-200'
        )}>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple
            onChange={handleUpload} className="hidden" disabled={uploading} />
          {uploading ? (
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="font-sans text-sm text-stone-500">{progress}</p>
              <p className="font-sans text-xs text-stone-400 mt-1">Uploading to Cloudinary…</p>
            </div>
          ) : (
            <div className="text-center">
              <Upload size={24} className="text-stone-300 mx-auto mb-2" />
              <p className="font-sans text-sm font-medium text-stone-600">Click to upload images</p>
              <p className="font-sans text-xs text-stone-400 mt-1">Multiple files • JPG, PNG, WebP • Max 10MB each</p>
            </div>
          )}
        </label>

        {error && (
          <div className="mt-4 flex items-start gap-2 text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span className="font-sans text-sm">{error}</span>
          </div>
        )}
      </div>

      {/* Image grid */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-xl font-light text-stone-900">
          Gallery ({loading ? '…' : images.length} images)
        </h2>
        <button onClick={fetchImages} className="flex items-center gap-2 font-sans text-xs text-stone-500 hover:text-stone-900 transition-colors duration-200">
          <RefreshCw size={13} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl bg-ivory-300 animate-pulse" />
          ))}
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 text-stone-400">
          <Images size={32} className="mx-auto mb-3 opacity-30" />
          <p className="font-sans text-sm">No images yet. Upload some above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {images.map(img => (
            <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-ivory-300">
              <Image src={img.src} alt={img.alt || ''} fill className="object-cover" sizes="160px" />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/60 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="font-sans text-[10px] text-white line-clamp-1 mb-1">{img.alt}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[9px] text-gold-300 uppercase tracking-wider">{img.category}</span>
                    <button onClick={() => deleteImage(img.id, img.public_id)}
                      className="w-6 h-6 rounded-full bg-red-500/90 flex items-center justify-center hover:bg-red-500 transition-colors duration-200">
                      <Trash2 size={11} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Reviews Tab ───────────────────────────────────────────────────────────────
function ReviewsTab() {
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const supabase = createClient()

  const fetchReviews = useCallback(async () => {
    setLoading(true)
    setError('')
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setReviews(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchReviews() }, [fetchReviews])

  const approve = async (id: string) => {
    const { error } = await supabase.from('reviews').update({ approved: true }).eq('id', id)
    if (error) { setError(error.message); return }
    setReviews(prev => prev.map(r => r.id === id ? { ...r, approved: true } : r))
  }

  const remove = async (id: string) => {
    if (!confirm('Delete this review permanently?')) return
    const { error } = await supabase.from('reviews').delete().eq('id', id)
    if (error) { setError(error.message); return }
    setReviews(prev => prev.filter(r => r.id !== id))
  }

  const pending  = reviews.filter(r => !r.approved)
  const approved = reviews.filter(r => r.approved)

  if (loading) return <div className="flex justify-center py-16"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-10">
      {error && <p className="font-sans text-sm text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}

      <div>
        <h2 className="font-serif text-xl font-light text-stone-900 mb-5">
          Pending Approval ({pending.length})
        </h2>
        {pending.length === 0 ? (
          <p className="font-sans text-sm text-stone-400">No pending reviews.</p>
        ) : (
          <div className="space-y-3">
            {pending.map(r => (
              <div key={r.id} className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <p className="font-sans text-sm font-semibold text-stone-900">{r.name}</p>
                    <span className="font-sans text-xs text-stone-400">{r.location}</span>
                    <span className="text-gold-500 text-xs">{'★'.repeat(r.rating)}</span>
                  </div>
                  <p className="font-sans text-sm text-stone-600 leading-relaxed">{r.body}</p>
                  <p className="font-sans text-xs text-stone-400 mt-2">{r.event_type} · {new Date(r.created_at).toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' })}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => approve(r.id)}
                    className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center hover:bg-emerald-400 transition-colors duration-200">
                    <Check size={15} className="text-white" />
                  </button>
                  <button onClick={() => remove(r.id)}
                    className="w-9 h-9 rounded-full bg-red-400 flex items-center justify-center hover:bg-red-500 transition-colors duration-200">
                    <X size={15} className="text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="font-serif text-xl font-light text-stone-900 mb-5">
          Published ({approved.length})
        </h2>
        <div className="space-y-3">
          {approved.map(r => (
            <div key={r.id} className="bg-white border border-[#E7DDD2] rounded-2xl p-5 flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-sans text-sm font-semibold text-stone-900">{r.name}</p>
                  <span className="font-sans text-xs text-stone-400">{r.location}</span>
                  <span className="text-gold-500 text-xs">{'★'.repeat(r.rating)}</span>
                </div>
                <p className="font-sans text-sm text-stone-500 leading-relaxed">{r.body}</p>
              </div>
              <button onClick={() => remove(r.id)}
                className="w-8 h-8 rounded-full border border-red-200 flex items-center justify-center hover:bg-red-50 transition-colors duration-200 shrink-0">
                <Trash2 size={13} className="text-red-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Packages Tab ──────────────────────────────────────────────────────────────
function PackagesTab() {
  const [packages, setPackages] = useState<any[]>([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')
  const supabase = createClient()

  useEffect(() => {
    supabase.from('packages').select('*').order('sort_order').then(({ data, error }) => {
      if (error) setError(error.message)
      else setPackages(data ?? [])
      setLoading(false)
    })
  }, [])

  const save = async (pkg: any) => {
    const { error } = await supabase.from('packages').update({
      name:        pkg.name,
      price:       pkg.price,
      description: pkg.description,
      features:    pkg.features,
      highlighted: pkg.highlighted,
    }).eq('id', pkg.id)
    if (error) setError(error.message)
    else setError('')
  }

  if (loading) return <div className="flex justify-center py-16"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div>
      <h2 className="font-serif text-2xl font-light text-stone-900 mb-2">Edit Packages</h2>
      <p className="font-sans text-sm text-stone-500 mb-8">Changes save directly to Supabase and appear live immediately.</p>
      {error && <p className="font-sans text-sm text-red-500 mb-6 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packages.map(pkg => (
          <PackageEditor key={pkg.id} pkg={pkg} onSave={save} />
        ))}
      </div>
    </div>
  )
}

function PackageEditor({ pkg, onSave }: { pkg: any; onSave: (p: any) => void }) {
  const [local,        setLocal]        = useState({ ...pkg })
  const [featuresText, setFeaturesText] = useState((pkg.features ?? []).join('\n'))
  const [saving,       setSaving]       = useState(false)
  const [saved,        setSaved]        = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await onSave({ ...local, features: featuresText.split('\n').map((f: string) => f.trim()).filter(Boolean) })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inp = "w-full bg-ivory-100 border border-[#E7DDD2] rounded-xl px-3 py-2.5 font-sans text-sm text-stone-800 focus:outline-none focus:border-gold-400 transition-colors duration-200"

  return (
    <div className={cn('bg-white rounded-3xl p-6 space-y-4 border', local.highlighted ? 'border-gold-400' : 'border-[#E7DDD2]')}>
      {local.highlighted && (
        <div className="text-center">
          <span className="bg-gold-500 text-white font-sans text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
            Most Popular
          </span>
        </div>
      )}
      <div>
        <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-1.5">Package Name</label>
        <input value={local.name} onChange={e => setLocal({ ...local, name: e.target.value })} className={inp} />
      </div>
      <div>
        <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-1.5">Price</label>
        <input value={local.price} onChange={e => setLocal({ ...local, price: e.target.value })} className={inp} placeholder="$2,800" />
      </div>
      <div>
        <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-1.5">Description</label>
        <textarea value={local.description} onChange={e => setLocal({ ...local, description: e.target.value })} rows={2} className={cn(inp, 'resize-none')} />
      </div>
      <div>
        <label className="block font-sans text-xs text-stone-400 uppercase tracking-wider mb-1.5">Features (one per line)</label>
        <textarea value={featuresText} onChange={e => setFeaturesText(e.target.value)} rows={7} className={cn(inp, 'resize-none')} />
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={local.highlighted} onChange={e => setLocal({ ...local, highlighted: e.target.checked })}
          className="w-4 h-4 accent-gold-500" />
        <span className="font-sans text-sm text-stone-600">Mark as "Most Popular"</span>
      </label>
      <button onClick={handleSave} disabled={saving}
        className={cn('w-full font-sans text-sm font-medium py-3 rounded-xl transition-all duration-200',
          saved ? 'bg-emerald-500 text-white' : 'bg-gold-500 hover:bg-gold-400 text-white disabled:opacity-60')}>
        {saving ? 'Saving…' : saved ? '✓ Saved' : 'Save Changes'}
      </button>
    </div>
  )
}
