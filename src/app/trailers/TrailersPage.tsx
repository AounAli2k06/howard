'use client'

import { useSearchParams } from 'next/navigation'
import { TrailersPageContent } from '@/components/pages/SharedPageContent'

export default function TrailersPage() {
  const searchParams = useSearchParams()
  const type = searchParams.get('type') ?? undefined
  return <TrailersPageContent type={type} />
}
