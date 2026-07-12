'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles, ArrowRight, Check } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/config'

// Honest urgency for a brand-new studio: real capacity-based scarcity (a few
// builds at a time) plus a fair founding-client value exchange. No fabricated
// "3 spots left" counters — the scarcity here is genuine and stated plainly.
const youGet = [
  'Founding-client pricing — locked in before rates rise',
  'Direct line to the founder for the life of your site',
  'Priority build slot and faster turnaround',
]
const iAsk = [
  'Honest feedback while we build',
  'A short review once you love the result',
  'Permission to feature your site in the portfolio',
]

export default function FoundingOffer() {
  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(37,99,235,0.10) 0%, transparent 70%)' }} />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-[#2563EB]/30 bg-[#0d1424] p-8 sm:p-12 text-center"
          style={{ boxShadow: '0 0 80px rgba(37,99,235,0.15)' }}
        >
          <div className="inline-flex items-center gap-2 border border-[#2563EB]/40 bg-[#2563EB]/10 text-[#60a5fa] text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-[0.12em]">
            <Sparkles size={13} /> Founding Client Offer
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
            Be one of my first clients.<br />Get founder-level treatment for it.
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10">
            I only take a few builds at a time so each one gets my full attention — which means founding spots are genuinely limited. In exchange for being early, you get more, for less.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-10">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6">
              <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.15em] mb-4">What you get</p>
              <ul className="space-y-3">
                {youGet.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="w-5 h-5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-[#10B981]" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d1117] p-6">
              <p className="text-white/40 text-xs font-bold uppercase tracking-[0.15em] mb-4">All I ask in return</p>
              <ul className="space-y-3">
                {iAsk.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="w-5 h-5 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-white/60" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href={SITE_CONFIG.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
          >
            Claim a founding spot
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-white/30 text-xs mt-4">No deposit to book the call · you approve the design before you pay a cent</p>
        </motion.div>
      </div>
    </section>
  )
}
