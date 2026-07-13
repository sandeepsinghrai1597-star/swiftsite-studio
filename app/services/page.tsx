import type { Metadata } from 'next'
import PricingPanels from '@/components/home/PricingPanels'
import DeliveryTimeline from '@/components/home/DeliveryTimeline'
import ComparisonTable from '@/components/home/ComparisonTable'
import AddonsMatrix from '@/components/home/AddonsMatrix'
import GuaranteeTrust from '@/components/home/GuaranteeTrust'
import CTASection from '@/components/home/CTASection'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Affordable Web Design for Small Business | Pricing From $299 | SwiftSite Studio',
  description: 'Affordable web design for small business in the US and Canada. Fixed packages from $299 — landing pages, business websites, and SEO-ready sites delivered in 3–5 days. No hidden fees.',
  openGraph: {
    title: 'Affordable Web Design for Small Business | From $299 | SwiftSite Studio',
    description: 'Fixed-price web design packages from $299. Delivered in 3–5 days. Serving small businesses across the US and Canada.',
    url: absoluteUrl('/services'),
  },
  alternates: { canonical: absoluteUrl('/services') },
}

const promises = [
  { icon: '⚡', title: '3–5 Day Delivery', desc: 'Most sites go live within a week of your first message.' },
  { icon: '🔒', title: 'Satisfaction Guarantee', desc: "If it doesn't look great, we redo it — free." },
  { icon: '💳', title: '50 / 50 Payment', desc: 'Half upfront. Half on delivery. No surprises.' },
  { icon: '📱', title: 'Mobile-First Always', desc: 'Every site is tested on all screen sizes before delivery.' },
]

export default function ServicesPage() {
  return (
    <main className="bg-[#020817] pt-16">

      {/* Hero */}
      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-4xl mx-auto px-4">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Services</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-5">
            Simple Plans.<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Real Results.</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            No bloated agency packages. No six-week timelines. Just what your business actually needs — delivered fast.
          </p>
        </div>
      </section>

      {/* Promises grid */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {promises.map((p) => (
              <div key={p.title} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-6 text-center">
                <div className="text-3xl mb-3">{p.icon}</div>
                <p className="text-white font-bold text-sm mb-1">{p.title}</p>
                <p className="text-white/35 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingPanels />

      {/* Day-by-day delivery timeline (moved from homepage) */}
      <DeliveryTimeline />

      {/* Comparison */}
      <ComparisonTable />

      {/* Add-ons */}
      <AddonsMatrix />

      {/* Ownership & guarantee trust (moved from homepage) */}
      <GuaranteeTrust />

      {/* CTA */}
      <CTASection />
    </main>
  )
}
