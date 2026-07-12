'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import CalendlyButton from '@/components/ui/CalendlyButton'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="bg-[#020817] pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/10 via-transparent to-[#06B6D4]/10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#2563EB]/60 to-transparent" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-[0.15em] px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              Limited spots available each month
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5 leading-[1.05]">
              Ready to get your<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                website?
              </span>
            </h2>

            <p className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
              Be one of my first clients — and get founder-level attention for it. I reply to every message within 24 hours, usually much faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
              >
                Start Your Project Today
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <CalendlyButton
                label="Book a Free 15-Min Call"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px] cursor-pointer bg-transparent"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-white/25 text-xs font-medium">
              {['50% upfront · 50% on delivery', 'Reply within 24 hours', '100% satisfaction guarantee', 'No contracts'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-[#10B981]">✓</span> {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
