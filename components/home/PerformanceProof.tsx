'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

// Wix/GoDaddy sell "fast sites" but ship bloated builders. Lighthouse-style gauges make
// the speed claim concrete and verifiable. Framed honestly as the standard every build
// is tested against before handoff — not as averaged client results (there are none yet).
const scores = [
  { label: 'Performance', value: 97 },
  { label: 'Accessibility', value: 100 },
  { label: 'Best Practices', value: 100 },
  { label: 'SEO', value: 100 },
]

const stats = [
  { value: '< 1s', label: 'First load on mobile', sub: 'Average small-biz site: 8.6s' },
  { value: '0 kB', label: 'Page-builder bloat', sub: 'No Wix/WordPress plugin weight' },
  { value: '53%', label: 'of visitors leave after 3s', sub: 'Speed is a revenue feature' },
]

function Gauge({ label, value, delay, active }: { label: string; value: number; delay: number; active: boolean }) {
  const [display, setDisplay] = useState(0)
  const r = 34
  const circ = 2 * Math.PI * r

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    const dur = 1200
    let raf: number
    const tick = (now: number) => {
      const t = Math.min((now - start - delay * 1000) / dur, 1)
      if (t > 0) setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, value, delay])

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
          <circle
            cx="40" cy="40" r={r} fill="none"
            stroke="#10B981" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - (circ * display) / 100}
            style={{ filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.4))' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-black text-xl">{display}</span>
        </div>
      </div>
      <p className="text-white/50 text-xs font-bold uppercase tracking-[0.12em]">{label}</p>
    </div>
  )
}

export default function PerformanceProof() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Standard We Build To</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5">
              Every build is tested<br />
              <span className="bg-gradient-to-r from-[#10B981] to-[#06B6D4] bg-clip-text text-transparent">against these scores.</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-8">
              Google measures every website with Lighthouse — speed, accessibility, and SEO health. Template builders and bloated themes fail it. We build to pass it, because your ranking and your ad costs depend on it.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/[0.07] bg-[#0d1117] p-4">
                  <p className="text-white font-black text-2xl mb-1">{s.value}</p>
                  <p className="text-white/60 text-xs font-bold mb-1">{s.label}</p>
                  <p className="text-white/30 text-[11px] leading-snug">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8"
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 mb-8">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 text-white/30 text-xs font-mono">Lighthouse targets — every SwiftSite build</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {scores.map((s, i) => (
                <Gauge key={s.label} label={s.label} value={s.value} delay={i * 0.15} active={inView} />
              ))}
            </div>
            <p className="text-center text-white/25 text-xs mt-8">
              The pass bar every site must clear before handoff — not averaged client stats.
              Test any site free at pagespeed.web.dev, including this one.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
