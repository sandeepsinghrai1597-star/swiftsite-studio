import type { Metadata } from 'next'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Portfolio — Website Design Work | SwiftSite Studio',
  description: 'Browse our portfolio of websites built for contractors, salons, restaurants, coaches, and real estate businesses across the US and Canada.',
  openGraph: {
    title: 'Portfolio — Website Design Work | SwiftSite Studio',
    description: 'Concept builds that show the quality and range we deliver — before you commit.',
    url: absoluteUrl('/portfolio'),
  },
  alternates: { canonical: absoluteUrl('/portfolio') },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
