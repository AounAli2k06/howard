import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory-100 flex items-center justify-center">
      <div className="text-center px-6">
        <p className="font-serif text-8xl font-light text-stone-200 mb-6">404</p>
        <h1 className="font-serif text-3xl font-light text-stone-900 mb-4">
          Page not found
        </h1>
        <p className="font-sans text-sm text-stone-500 max-w-sm mx-auto leading-relaxed mb-10">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back to somewhere beautiful.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            Go Home <ArrowRight size={16} />
          </Link>
          <Link href="/gallery" className="btn-outline">
            View Gallery
          </Link>
        </div>
      </div>
    </div>
  )
}
