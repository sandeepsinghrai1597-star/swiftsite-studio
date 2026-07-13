'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { projects } from '@/lib/projects'
import { ArrowRight } from 'lucide-react'
import CaseStudies from '@/components/home/CaseStudies'
import CTASection from '@/components/home/CTASection'

const filters = ['All', 'Restaurants', 'Contractors', 'Salons', 'Coaches', 'Real Estate']

export default function PortfolioPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.type === active)

  return (
    <main className="bg-[#020817] pt-16">

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">Concept Builds</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-5 leading-[1.05]">
            See the quality<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">before you commit.</span>
          </h1>
          <p className="text-white/40 text-lg">
            These are concept builds — original designs across the industries we work in, made to show our range. No templates, no stock imagery. Your site is built from scratch for your business.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  active === f
                    ? 'bg-[#2563EB] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                    : 'border border-white/[0.08] text-white/40 hover:text-white hover:border-white/20 bg-transparent'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0d1117] hover:border-[#2563EB]/30 transition-all hover:-translate-y-1"
              >
                {/* Preview */}
                <div className="h-52 relative overflow-hidden" style={{ background: p.colors.bg }}>
                  <div style={{ background: p.colors.nav }} className="px-3 py-2 flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                    </div>
                    <div className="flex-1 bg-white/10 rounded-sm h-3 mx-2" />
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="h-4 rounded-full w-3/5" style={{ background: p.colors.accent, opacity: 0.9 }} />
                    <div className="h-2.5 rounded-full w-4/5 bg-white/20" />
                    <div className="h-2.5 rounded-full w-3/5 bg-white/15" />
                    <div className="flex gap-2 mt-3">
                      <div className="h-8 rounded-lg w-24" style={{ background: p.colors.accent }} />
                      <div className="h-8 rounded-lg w-24 bg-white/10 border border-white/20" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {[0, 1].map((j) => (
                        <div key={j} className="rounded-lg p-2 space-y-1.5" style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid ${p.colors.accent}30` }}>
                          <div className="h-2 rounded-full w-3/4 bg-white/25" />
                          <div className="h-2 rounded-full w-1/2 bg-white/15" />
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#020817]/0 group-hover:bg-[#020817]/70 transition-all flex items-center justify-center">
                    <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 border border-white/30 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl text-sm">
                      View Project <ArrowRight size={14} />
                    </span>
                  </div>
                </div>

                {/* Card footer */}
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-1">{p.type}</p>
                    <h3 className="font-bold text-white">{p.title}</h3>
                    <p className="text-white/35 text-sm">{p.location}</p>
                  </div>
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="shrink-0 border border-white/[0.08] hover:bg-[#2563EB] hover:border-[#2563EB] text-white/50 hover:text-white p-2.5 rounded-xl transition-all"
                    aria-label={`View ${p.title} project`}
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Example-build walkthroughs (moved from homepage) */}
      <CaseStudies />

      <CTASection />
    </main>
  )
}
