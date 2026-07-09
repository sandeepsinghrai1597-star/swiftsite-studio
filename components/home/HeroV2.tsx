'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Zap, Star } from 'lucide-react'

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-[560px] ml-auto">
      {/* Glow behind mockup */}
      <div className="absolute inset-0 bg-[#2563EB]/20 blur-[80px] rounded-full scale-75" />

      {/* Main browser window */}
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ perspective: '1200px' }}
        className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60 bg-[#0d1117]"
      >
        {/* Browser bar */}
        <div className="bg-[#161b22] border-b border-white/[0.06] px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 bg-[#0d1117] border border-white/[0.08] rounded-md px-3 py-1 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#10b981]" />
            <span className="text-white/30 text-xs">profix-plumbing.com</span>
          </div>
        </div>

        {/* Fake website content */}
        <div className="bg-[#0a0f1e] p-0 overflow-hidden">
          {/* Fake nav */}
          <div className="bg-[#0d1424] border-b border-white/[0.05] px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-[#2563EB]" />
              <div className="h-3 w-20 bg-white/20 rounded-full" />
            </div>
            <div className="hidden sm:flex gap-4">
              {[60, 48, 56, 44].map((w, i) => (
                <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: w }} />
              ))}
            </div>
            <div className="h-7 w-20 rounded-lg bg-[#2563EB]" />
          </div>

          {/* Fake hero */}
          <div className="px-5 pt-7 pb-5 space-y-3">
            <div className="h-2 w-32 rounded-full bg-[#2563EB]/40" />
            <div className="h-6 w-4/5 rounded-full bg-white/20" />
            <div className="h-6 w-3/5 rounded-full bg-white/15" />
            <div className="h-3 w-4/5 rounded-full bg-white/10 mt-1" />
            <div className="h-3 w-2/3 rounded-full bg-white/10" />
            <div className="flex gap-3 pt-2">
              <div className="h-9 w-28 rounded-lg bg-[#2563EB]" />
              <div className="h-9 w-28 rounded-lg border border-white/20" />
            </div>
          </div>

          {/* Stats bar */}
          <div className="mx-5 mb-5 rounded-xl bg-white/[0.04] border border-white/[0.06] px-4 py-3 grid grid-cols-3 gap-4">
            {['23 Calls', '4 Days', '5★'].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-white/80 font-bold text-sm">{s}</div>
                <div className="h-1.5 w-full rounded-full bg-white/10 mt-1.5" />
              </div>
            ))}
          </div>

          {/* Service cards */}
          <div className="grid grid-cols-2 gap-3 px-5 pb-5">
            {[
              { c: '#2563EB' }, { c: '#06B6D4' }, { c: '#10B981' }, { c: '#8B5CF6' },
            ].map((card, i) => (
              <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 space-y-2">
                <div className="w-7 h-7 rounded-lg" style={{ background: card.c + '33', border: `1px solid ${card.c}40` }}>
                  <div className="w-3 h-3 rounded-sm m-2" style={{ background: card.c }} />
                </div>
                <div className="h-2.5 w-3/4 rounded-full bg-white/20" />
                <div className="h-2 w-full rounded-full bg-white/10" />
                <div className="h-2 w-2/3 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating badge — Live */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: 'spring', stiffness: 200 }}
        className="absolute -top-4 -right-4 bg-[#10B981] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 z-20"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        LIVE IN 4 DAYS
      </motion.div>

      {/* Floating card — Revenue */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute -bottom-5 -left-6 bg-[#161b22] border border-white/10 rounded-2xl px-4 py-3 shadow-xl z-20 min-w-[160px]"
      >
        <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">New leads this week</p>
        <p className="text-white font-black text-xl">+23 <span className="text-[#10B981] text-sm font-semibold">↑ 68%</span></p>
        <div className="flex gap-1 mt-2">
          {[40, 55, 35, 70, 50, 80, 65].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-[#2563EB]" style={{ height: h / 8 + 4 }} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default function HeroV2() {
  return (
    <section className="relative bg-[#020817] min-h-screen flex items-center overflow-hidden pt-16">
      {/* Grid texture */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Radial fade */}
      <div className="absolute inset-0 bg-radial-gradient" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center w-full">

        {/* LEFT: Copy */}
        <motion.div
          className="order-2 lg:order-1"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#60a5fa] text-xs font-semibold px-4 py-2 rounded-full mb-7 backdrop-blur-sm">
            <Zap size={12} fill="#60a5fa" />
            3–5 Day Delivery · Starting at $299
          </div>

          <h1 className="text-[clamp(2.6rem,5vw,4.2rem)] font-black text-white leading-[1.05] tracking-tight mb-6">
            Websites that turn<br />
            <span className="bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
              visitors into revenue,
            </span>
            <br />delivered in days.
          </h1>

          <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-md">
            Affordable web design for small business owners across the US and Canada. No bloated agency fees. No 6-week timelines. Fixed pricing from $299 — live before your competitors even schedule a meeting.
          </p>

          <div className="flex mb-10">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-7 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] min-h-[52px]"
            >
              Claim Your Spot
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mini social proof */}
          <div className="flex items-center gap-6">
            <div className="flex -space-x-2">
              {['#2563EB', '#06B6D4', '#10B981', '#8B5CF6'].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#020817] flex items-center justify-center text-xs font-bold text-white" style={{ background: c }}>
                  {['M', 'S', 'J', 'L'][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#FBBF24" className="text-[#FBBF24]" />)}
              </div>
              <p className="text-white/40 text-xs">50+ businesses launched this year</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Mockup */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <DashboardMockup />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </section>
  )
}
