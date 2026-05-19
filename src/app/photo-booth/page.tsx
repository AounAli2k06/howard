'use client'

import { useEffect } from 'react'
import { ExternalLink } from 'lucide-react'

export default function PhotoBoothPage() {
  useEffect(() => {
    // Redirect to sister site after brief delay
    const timer = setTimeout(() => {
      window.location.href = 'https://queensphotobooth.com'
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-ivory-100 flex items-center justify-center">
      <div className="text-center px-6">
        <p className="label-sm mb-4">Redirecting you to</p>
        <h1 className="font-serif text-4xl font-light text-stone-900 mb-4">
          Queens Photo Booth
        </h1>
        <p className="font-sans text-sm text-stone-500 mb-8">
          Our sister company — premium photo booth rentals for events across NYC.
        </p>
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-5 h-5 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
          <span className="font-sans text-sm text-stone-500">Taking you there now...</span>
        </div>
        <a
          href="https://queensphotobooth.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <ExternalLink size={15} />
          Go to Queens Photo Booth
        </a>
      </div>
    </div>
  )
}
