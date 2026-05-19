import type { Metadata } from 'next'
import { AffiliatesPageContent } from '@/components/pages/SharedPageContent'

export const metadata: Metadata = {
  title: 'Affiliates & Partner Venues — Howard Beach Studios',
  description: "Howard Beach Studios' partner venues across NYC — Russo's on the Bay, Jericho Terrace, Brooklyn Botanical Gardens, and more.",
}

export default function AffiliatesPage() {
  return <AffiliatesPageContent />
}
