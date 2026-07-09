'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Zap, Lock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-[#0A0F2C] min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#2563EB]/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#06B6D4] text-sm font-semibold px-4 py-2 rounded-full mb-6"
          >
            <Zap size={14} fill="#06B6D4" />
            3–5 Day Delivery Guaranteed
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
          >
            Your Website.{' '}
            <span className="text-[#2563EB]">Delivered</span> in Days.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg"
          >
            We build clean, professional websites and landing pages for small businesses across the US & Canada. No agencies. No bloat. Just results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <Link
              href="/contact"
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-lg font-bold text-base transition-all hover:scale-[1.03] text-center min-h-[52px] flex items-center justify-center"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/portfolio"
              className="border-2 border-white/40 hover:border-white text-white px-8 py-4 rounded-lg font-bold text-base transition-all hover:scale-[1.03] text-center min-h-[52px] flex items-center justify-center"
            >
              See Our Work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-x-6 gap-y-2 mb-6"
          >
            {['✓ 50+ Websites Delivered', '✓ 3–5 Day Turnaround', '✓ 100% Satisfaction Rate'].map((s) => (
              <span key={s} className="text-white/60 text-sm">{s}</span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 text-white/40 text-sm"
          >
            <Lock size={12} />
            50% upfront · 50% on delivery · 100% satisfaction guarantee
          </motion.p>
        </div>

        {/* Browser mockup */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block"
        >
          <div className="relative">
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Browser chrome */}
              <div className="bg-white/10 px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <div className="w-3 h-3 rounded-full bg-green-400/70" />
                <div className="flex-1 bg-white/10 rounded-full px-3 py-1 ml-4 text-white/40 text-xs">
                  yourbusiness.com
                </div>
              </div>
              {/* Mockup content */}
              <div className="p-6 space-y-4">
                <div className="h-4 bg-[#2563EB]/40 rounded-full w-2/3" />
                <div className="h-3 bg-white/10 rounded-full w-full" />
                <div className="h-3 bg-white/10 rounded-full w-4/5" />
                <div className="h-10 bg-[#2563EB]/30 rounded-lg w-40 mt-4" />
                <div className="grid grid-cols-3 gap-3 mt-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                      <div className="w-8 h-8 bg-[#2563EB]/30 rounded-lg" />
                      <div className="h-2 bg-white/20 rounded-full" />
                      <div className="h-2 bg-white/10 rounded-full w-3/4" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -bottom-4 -left-4 bg-[#10B981] text-white px-4 py-2 rounded-xl shadow-xl text-sm font-bold"
            >
              ✓ Live in 5 days!
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
