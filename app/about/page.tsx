import type { Metadata } from 'next'
import { Zap, Shield, Heart, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import CTASection from '@/components/home/CTASection'
import FoundingOffer from '@/components/home/FoundingOffer'
import FounderPhoto from '@/components/about/FounderPhoto'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'About SwiftSite Studio | Affordable Web Design for Small Business in US & Canada',
  description: 'SwiftSite Studio offers affordable web design for small business owners across the US and Canada. Clean, fast websites from $299 — no bloat, no long timelines, no hidden fees.',
  openGraph: {
    title: 'About SwiftSite Studio | Affordable Web Design for Small Business',
    description: 'A lean studio building affordable, professional websites for small businesses in the US and Canada.',
    url: absoluteUrl('/about'),
  },
  alternates: { canonical: absoluteUrl('/about') },
}

const values = [
  { icon: Zap, title: 'Speed', desc: 'Most sites are live within 3–5 days. No drawn-out timelines, no waiting rooms.', color: '#2563EB' },
  { icon: Shield, title: 'Quality', desc: 'Every site is tested across devices and built to convert visitors into customers.', color: '#06B6D4' },
  { icon: Heart, title: 'Transparency', desc: 'Clear pricing. Clear timelines. No surprise invoices — ever.', color: '#10B981' },
]

// Honest facts about how we work — no invented client counts or satisfaction
// percentages (we're a new studio; the memory of getting burned by fake proof
// is exactly what our customers have).
const stats = [
  { value: '3–5', label: 'Days to Delivery' },
  { value: '$299', label: 'Fixed Pricing From' },
  { value: '50/50', label: 'Pay Half Upfront, Half on Delivery' },
  { value: '$0', label: 'Hidden Fees' },
]

export default function AboutPage() {
  return (
    <main className="bg-[#020817] pt-16">

      {/* Hero */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">Our Story</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-5 leading-[1.05]">
            We Build Websites.<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">You Build Your Business.</span>
          </h1>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            A lean studio focused on one thing: getting small businesses online fast, with sites that actually convert.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-white/[0.06] bg-[#0d1117]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-8 text-center ${i < 3 ? 'border-r border-white/[0.06]' : ''}`}>
                <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                <p className="text-white/35 text-xs font-medium uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">Why We Started</p>
          <h2 className="text-3xl font-black text-white mb-6">The problem we set out to solve</h2>
          <p className="text-white/50 text-lg leading-relaxed mb-4">
            Too many great small businesses are losing customers every day because their website looks like it was built in 2009 — or doesn&apos;t exist at all. Meanwhile, traditional agencies charge $5,000+ and take months to deliver.
          </p>
          <p className="text-white/50 text-lg leading-relaxed">
            SwiftSite Studio was built to fix that. We deliver fast, clean, professional websites for business owners across the US and Canada — at a price that actually makes sense for a small business. No bloated packages. No six-week timelines. No surprise invoices. Just a great-looking site delivered in days.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Our Values</p>
            <h2 className="text-4xl font-black text-white">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8 text-center group hover:border-[#2563EB]/30 transition-all">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: v.color + '15', border: `1px solid ${v.color}25` }}>
                  <v.icon size={24} style={{ color: v.color }} />
                </div>
                <h3 className="font-black text-white text-xl mb-2">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Team</p>
          <h2 className="text-4xl font-black text-white mb-12">Who&apos;s Behind SwiftSite</h2>

          <div className="inline-flex flex-col sm:flex-row items-center gap-8 rounded-3xl border border-white/[0.07] bg-[#0d1117] p-10 text-left max-w-2xl w-full">
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#2563EB]/40" style={{ boxShadow: '0 0 40px rgba(37,99,235,0.2)' }}>
                <FounderPhoto />
              </div>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center">
                <Zap size={14} fill="white" className="text-white" />
              </div>
            </div>
            <div>
              <h3 className="font-black text-white text-2xl mb-1">Sandeep R.</h3>
              <p className="text-[#2563EB] font-semibold text-sm mb-3">Founder & Lead Designer</p>
              <p className="text-white/40 text-sm leading-relaxed mb-4">
                Building clean, conversion-focused websites for small businesses across North America. Every project gets personal attention — not a template and a handoff.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[#60a5fa] text-sm font-semibold hover:gap-3 transition-all"
              >
                Work with me <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founding-client offer (moved from homepage) */}
      <FoundingOffer />

      <CTASection />
    </main>
  )
}
