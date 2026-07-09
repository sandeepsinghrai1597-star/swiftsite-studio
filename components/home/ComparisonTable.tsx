'use client'
import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'

const rows = [
  { feature: 'Price',                   starter: '$299',   business: '$599',   premium: '$999' },
  { feature: 'Pages',                   starter: '1',      business: '5',      premium: '5' },
  { feature: 'Delivery time',           starter: '3–5d',   business: '3–5d',   premium: '2–3d' },
  { feature: 'Mobile responsive',       starter: true,     business: true,     premium: true },
  { feature: 'Contact form',            starter: true,     business: true,     premium: true },
  { feature: 'On-page SEO',             starter: 'Basic',  business: 'Full',   premium: 'Full+' },
  { feature: 'Google Analytics',        starter: false,    business: true,     premium: true },
  { feature: 'Google Search Console',   starter: false,    business: false,    premium: true },
  { feature: 'Copywriting',             starter: false,    business: false,    premium: true },
  { feature: 'Priority delivery',       starter: false,    business: false,    premium: true },
  { feature: 'Revision rounds',         starter: '1',      business: '2',      premium: '3' },
]

function Cell({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
  if (value === true) return (
    <div className="flex justify-center">
      <span className={`w-5 h-5 rounded-full flex items-center justify-center ${highlight ? 'bg-[#2563EB]' : 'bg-white/10'}`}>
        <Check size={11} className="text-white" strokeWidth={3} />
      </span>
    </div>
  )
  if (value === false) return (
    <div className="flex justify-center">
      <Minus size={14} className="text-white/15" />
    </div>
  )
  return <span className={`font-semibold text-sm ${highlight ? 'text-[#60a5fa]' : 'text-white/60'}`}>{value}</span>
}

export default function ComparisonTable() {
  return (
    <section className="bg-[#020817] pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Compare</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Feature breakdown</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden border border-white/[0.07]"
        >
          {/* Header */}
          <div className="grid grid-cols-4 bg-[#0d1117] border-b border-white/[0.07]">
            <div className="p-5 text-white/30 text-xs font-bold uppercase tracking-widest">Feature</div>
            {['Starter', 'Business', 'Premium'].map((p, i) => (
              <div key={p} className={`p-5 text-center ${i === 1 ? 'bg-[#2563EB]/10 border-x border-[#2563EB]/20' : ''}`}>
                <p className="text-white font-bold text-sm">{p}</p>
                {i === 1 && <p className="text-[#2563EB] text-[10px] font-bold mt-0.5">★ POPULAR</p>}
              </div>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-4 border-b border-white/[0.04] transition-colors hover:bg-white/[0.02] ${i % 2 === 0 ? 'bg-[#0d1117]' : 'bg-[#080d14]'}`}
            >
              <div className="px-5 py-4 text-white/50 text-sm">{row.feature}</div>
              <div className="px-5 py-4 flex justify-center items-center">
                <Cell value={row.starter} />
              </div>
              <div className="px-5 py-4 flex justify-center items-center bg-[#2563EB]/[0.06] border-x border-[#2563EB]/10">
                <Cell value={row.business} highlight />
              </div>
              <div className="px-5 py-4 flex justify-center items-center">
                <Cell value={row.premium} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
