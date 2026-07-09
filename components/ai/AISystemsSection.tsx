'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import DemoStrip from '@/components/ai/DemoStrip'
import { AI_SERVICES, AI_POSITIONING } from '@/lib/ai-systems'

// Homepage section introducing the AI Systems layer. Sits below
// "Why SwiftSite" and links out to /ai-systems — no pricing detail here,
// that lives on the hub.
export default function AISystemsSection() {
  return (
    <section className="bg-[#020817] py-24 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">New — AI Systems</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            Your website is the front door.<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              Now put someone at the desk.
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">{AI_POSITIONING.tagline}</p>
        </div>

        {/* Service teasers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
          {AI_SERVICES.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={s.href}
                className="group relative rounded-2xl border border-white/[0.07] bg-[#0d1117] p-6 overflow-hidden block h-full transition-transform hover:scale-[1.02]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${s.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: s.accent }}>{s.name}</p>
                  <p className="text-white/45 text-sm leading-relaxed mb-4">{s.outcome}</p>
                  <span className="text-sm font-semibold inline-flex items-center gap-1.5" style={{ color: s.accent }}>
                    Learn more <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Live demo */}
        <DemoStrip />

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-14">
          <Link
            href="/ai-systems"
            className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
          >
            Explore AI Systems
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/ai-systems#audit"
            className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
          >
            Get a Free AI-Readiness Audit
          </Link>
        </div>
      </div>
    </section>
  )
}
