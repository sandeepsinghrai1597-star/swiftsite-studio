'use client'
import { motion } from 'framer-motion'

const cards = [
  {
    col: 'lg:col-span-2', row: '',
    icon: '⚡',
    label: 'Speed',
    title: '3–5 Day Delivery',
    body: 'From first message to live website in under a week. No discovery phases. No waiting rooms.',
    accent: '#2563EB',
    bg: 'from-[#2563EB]/10 to-transparent',
  },
  {
    col: 'lg:col-span-1', row: '',
    icon: '📱',
    label: 'Mobile',
    title: '100% Mobile-First',
    body: 'Every site is tested across all screen sizes before delivery.',
    accent: '#06B6D4',
    bg: 'from-[#06B6D4]/10 to-transparent',
  },
  {
    col: 'lg:col-span-1', row: '',
    icon: '🔍',
    label: 'SEO',
    title: 'Built to Rank',
    body: 'On-page SEO, meta tags, sitemap and schema markup included in every build.',
    accent: '#10B981',
    bg: 'from-[#10B981]/10 to-transparent',
  },
  {
    col: 'lg:col-span-1', row: '',
    icon: '🎨',
    label: 'Design',
    title: 'Custom Design',
    body: 'No templates. Every site is crafted from scratch to match your brand.',
    accent: '#8B5CF6',
    bg: 'from-[#8B5CF6]/10 to-transparent',
  },
  {
    col: 'lg:col-span-2', row: '',
    icon: '💳',
    label: 'Pricing',
    title: 'Transparent Pricing. No Surprises.',
    body: '50% upfront. 50% on delivery. What you see is what you pay — no hidden fees, no scope creep invoices.',
    accent: '#F59E0B',
    bg: 'from-[#F59E0B]/10 to-transparent',
  },
]

export default function BentoFeatures() {
  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Why SwiftSite</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">Everything you need.<br />Nothing you don&apos;t.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className={`${card.col} relative rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 overflow-hidden group cursor-default`}
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              {/* Glow on hover */}
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `0 0 0 1px ${card.accent}30` }} />

              <div className="relative z-10">
                <div className="text-2xl mb-4">{card.icon}</div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: card.accent }}>{card.label}</p>
                <h3 className="text-white font-bold text-xl mb-2">{card.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{card.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
