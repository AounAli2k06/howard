import { Suspense } from 'react'
import TrailersPage from './TrailersPage'

export default function Page() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-ivory-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <TrailersPage />
    </Suspense>
  )
}
