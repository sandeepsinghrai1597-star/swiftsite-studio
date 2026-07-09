import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio — Website Design Work | SwiftSite Studio',
  description: 'Browse our portfolio of websites built for contractors, salons, restaurants, coaches, and real estate businesses across the US and Canada.',
  openGraph: {
    title: 'Portfolio — Website Design Work | SwiftSite Studio',
    description: 'Real websites built for real businesses. Browse our work.',
    url: 'https://swiftsitestudio.com/portfolio',
  },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
