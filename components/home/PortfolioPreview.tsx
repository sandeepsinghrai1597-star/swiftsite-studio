'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'
import { projects } from '@/lib/projects'
import { ArrowRight } from 'lucide-react'

const preview = projects.slice(0, 3)

export default function PortfolioPreview() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>Concept Builds</SectionLabel>
          <h2 className="text-4xl font-bold text-[#0A0F2C] mb-2">The kind of site you&rsquo;ll get</h2>
          <p className="text-[#64748B] max-w-xl mx-auto mt-3">Concept designs across the industries we build for — so you can see the quality and style before you commit.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {preview.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              {/* Colour-matched preview */}
              <div className="h-48 relative overflow-hidden" style={{ background: p.colors.bg }}>
                <div style={{ background: p.colors.nav }} className="px-3 py-2 flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400/70" />
                    <div className="w-2 h-2 rounded-full bg-yellow-400/70" />
                    <div className="w-2 h-2 rounded-full bg-green-400/70" />
                  </div>
                  <div className="flex-1 bg-white/10 rounded-sm h-2.5 mx-2" />
                </div>
                <div className="p-4 space-y-2">
                  <div className="h-4 rounded-full w-3/5" style={{ background: p.colors.accent, opacity: 0.9 }} />
                  <div className="h-2 rounded-full w-4/5 bg-white/20" />
                  <div className="h-2 rounded-full w-3/5 bg-white/15" />
                  <div className="h-7 rounded-lg w-24 mt-2" style={{ background: p.colors.accent }} />
                </div>
                <div className="absolute inset-0 bg-[#0A0F2C]/0 group-hover:bg-[#0A0F2C]/60 transition-all flex items-center justify-center">
                  <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 border border-white px-3 py-2 rounded-lg text-sm">
                    View Project <ArrowRight size={14} />
                  </span>
                </div>
              </div>
              <Link href={`/portfolio/${p.slug}`} className="block p-5">
                <p className="text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-1">{p.type}</p>
                <p className="font-bold text-[#0A0F2C] group-hover:text-[#2563EB] transition-colors">{p.title}</p>
                <p className="text-[#64748B] text-sm">{p.location}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/portfolio" className="text-[#2563EB] font-semibold hover:underline inline-flex items-center gap-1">
            See All Work <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
