'use client'
import { motion, useReducedMotion, useInView, animate, type Variants } from 'framer-motion'
import { Zap, Smartphone, Search, Palette, Wallet, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'

type Card = {
  span: string
  Icon: LucideIcon
  label: string
  title: string
  body: string
  accent: string
  visual?: 'timeline' | 'split'
}

const cards: Card[] = [
  {
    span: 'lg:col-span-2',
    Icon: Zap,
    label: 'Speed',
    title: '3–5 Day Delivery',
    body: 'From first message to live website in under a week. No discovery phases. No waiting rooms.',
    accent: '#2563EB',
    visual: 'timeline',
  },
  {
    span: 'lg:col-span-1',
    Icon: Smartphone,
    label: 'Mobile',
    title: '100% Mobile-First',
    body: 'Every site is tested across all screen sizes before delivery.',
    accent: '#06B6D4',
  },
  {
    span: 'lg:col-span-1',
    Icon: Search,
    label: 'SEO',
    title: 'Built to Rank',
    body: 'On-page SEO, meta tags, sitemap and schema markup included in every build.',
    accent: '#10B981',
  },
  {
    span: 'lg:col-span-1',
    Icon: Palette,
    label: 'Design',
    title: 'Custom Design',
    body: 'No templates. Every site is crafted from scratch to match your brand.',
    accent: '#8B5CF6',
  },
  {
    span: 'lg:col-span-2',
    Icon: Wallet,
    label: 'Pricing',
    title: 'Transparent Pricing. No Surprises.',
    body: 'What you see is what you pay — no hidden fees, no scope-creep invoices.',
    accent: '#F59E0B',
    visual: 'split',
  },
]

const trustChips = [
  'Fixed price, quoted upfront',
  'You own the code & domain',
  'Direct founder contact',
  '3–5 day turnaround',
]

// Cursor-follow spotlight: write pointer position into CSS vars the overlay reads.
function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

// Count-up number that runs once when scrolled into view.
function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduced = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setVal(to)
      return
    }
    const controls = animate(0, to, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, reduced, to])

  return (
    <span ref={ref} className={className}>
      {Math.round(val)}
    </span>
  )
}

const stages = ['Message', 'Design', 'Build', 'Review', 'Live']

function TimelineVisual({ accent }: { accent: string }) {
  const reduced = useReducedMotion()
  return (
    <div className="mt-7">
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-white/40 text-sm font-medium">Live in</span>
        <span className="text-2xl font-black tracking-tight" style={{ color: accent }}>
          <CountUp to={5} />
        </span>
        <span className="text-white/40 text-sm font-medium">days or less</span>
      </div>
      <div className="relative flex items-center gap-2">
        {stages.map((s, i) => (
          <div key={s} className="flex-1">
            <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: `${accent}1f` }}>
              <motion.div
                className="absolute inset-y-0 left-0 right-0 rounded-full"
                style={{
                  background: i === stages.length - 1 ? accent : `${accent}88`,
                  transformOrigin: 'left',
                }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 + i * 0.12, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <motion.p
              className="text-[10px] text-white/35 mt-1.5 font-semibold tracking-wide"
              initial={{ opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 + i * 0.12, duration: 0.3 }}
            >
              {s}
            </motion.p>
          </div>
        ))}
        {/* Traveling pulse that sweeps the track once it's filled */}
        {!reduced && (
          <motion.div
            aria-hidden
            className="absolute top-0 h-1.5 w-8 rounded-full blur-[2px]"
            style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
            initial={{ left: '0%', opacity: 0 }}
            whileInView={{ left: ['0%', '100%'], opacity: [0, 1, 0] }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 1.6, ease: 'easeInOut' }}
          />
        )}
      </div>
    </div>
  )
}

function SplitVisual({ accent }: { accent: string }) {
  return (
    <div className="mt-7">
      <div className="flex h-2.5 rounded-full overflow-hidden bg-white/[0.06] gap-0.5">
        <motion.div
          className="h-full rounded-l-full"
          style={{ background: accent }}
          initial={{ width: 0 }}
          whileInView={{ width: '50%' }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="h-full rounded-r-full"
          style={{ background: `${accent}55` }}
          initial={{ width: 0 }}
          whileInView={{ width: '50%' }}
          viewport={{ once: true }}
          transition={{ delay: 0.65, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <div className="flex justify-between mt-2.5 text-[11px] font-semibold">
        <span style={{ color: accent }}>50% upfront</span>
        <span className="text-white/40">50% on delivery</span>
      </div>
    </div>
  )
}

const headingContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const headingWord: Variants = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function BentoFeatures() {
  const reduced = useReducedMotion()

  return (
    <section className="relative bg-[#020817] py-28 overflow-hidden">
      {/* Fine grid, faded toward the edges */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 75% 60% at 50% 38%, #000 40%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 38%, #000 40%, transparent 78%)',
        }}
      />

      {/* Ambient orbs */}
      <motion.div
        aria-hidden
        className="absolute -top-32 -left-20 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.14), transparent 70%)' }}
        animate={reduced ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-32 -right-20 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)' }}
        animate={reduced ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-[#60a5fa] text-xs font-bold uppercase tracking-[0.2em] mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
            Why SwiftSite
          </motion.p>
          <motion.h2
            variants={headingContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.08]"
          >
            {'Everything you need.'.split(' ').map((w, i) => (
              <motion.span key={i} variants={headingWord} className="inline-block mr-[0.25em]">
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              variants={headingWord}
              className="inline-block bg-gradient-to-r from-white via-[#93c5fd] to-white bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_5s_linear_infinite]"
            >
              Nothing you don&apos;t.
            </motion.span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
          {cards.map((card, i) => {
            const { Icon } = card
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={`${card.span} group relative rounded-2xl p-px overflow-hidden`}
              >
                {/* Static base border */}
                <div aria-hidden className="absolute inset-0 rounded-2xl bg-white/[0.07]" />
                {/* Rotating gradient border beam — reveals on hover */}
                {!reduced && (
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <motion.div
                      className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2"
                      style={{
                        background: `conic-gradient(from 0deg, transparent 0deg, ${card.accent} 55deg, transparent 130deg)`,
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                )}

                {/* Content panel */}
                <div
                  onMouseMove={handleMouseMove}
                  style={{ '--mx': '50%', '--my': '50%' } as CSSProperties}
                  className="relative h-full rounded-[15px] bg-[#0d1117] p-7 overflow-hidden cursor-default flex flex-col"
                >
                  {/* Cursor-follow spotlight */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(340px circle at var(--mx) var(--my), ${card.accent}20, transparent 45%)`,
                    }}
                  />

                  <div className="relative z-10 flex flex-col flex-1">
                    {/* Icon tile */}
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{
                        background: `${card.accent}14`,
                        border: `1px solid ${card.accent}33`,
                        boxShadow: `0 0 24px ${card.accent}18`,
                      }}
                    >
                      <Icon size={22} style={{ color: card.accent }} strokeWidth={2.2} />
                    </motion.div>

                    <p
                      className="text-[11px] font-bold uppercase tracking-[0.18em] mb-2"
                      style={{ color: card.accent }}
                    >
                      {card.label}
                    </p>
                    <h3 className="text-white font-bold text-xl mb-2 tracking-tight">{card.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed">{card.body}</p>

                    {card.visual === 'timeline' && <TimelineVisual accent={card.accent} />}
                    {card.visual === 'split' && <SplitVisual accent={card.accent} />}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Trust chips — factual product promises, no fabricated proof */}
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {trustChips.map((chip) => (
            <motion.li
              key={chip}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-white/70 backdrop-blur-sm"
            >
              <Check size={14} className="text-[#10B981]" strokeWidth={2.6} />
              {chip}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }
      `}</style>
    </section>
  )
}
