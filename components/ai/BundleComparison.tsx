'use client'
import { motion } from 'framer-motion'
import { Check, X, Minus } from 'lucide-react'

type Cell = { text: string; tone: 'good' | 'bad' | 'meh' }

const columns: {
  name: string
  price: string
  accent: string
  highlight: boolean
  rows: Cell[]
}[] = [
  {
    name: 'Typical Agency',
    price: '$3,000–$5,000/mo',
    accent: '#F59E0B',
    highlight: false,
    rows: [
      { text: 'Done for you — by a rotating account team', tone: 'meh' },
      { text: '12-month contracts are standard', tone: 'bad' },
      { text: 'Retainer keeps billing whether you grow or not', tone: 'bad' },
      { text: 'You wait in a ticket queue for changes', tone: 'bad' },
    ],
  },
  {
    name: 'DIY Software Stack',
    price: '4+ subscriptions + your weekends',
    accent: '#8B5CF6',
    highlight: false,
    rows: [
      { text: 'Powerful tools — that you configure yourself', tone: 'meh' },
      { text: 'Chat, phone, automations & site never quite connect', tone: 'bad' },
      { text: 'Every update, retrain, and fix is on you', tone: 'bad' },
      { text: 'Per-call / per-message pricing creeps up', tone: 'bad' },
    ],
  },
  {
    name: 'SwiftSite Growth System',
    price: 'From $1,499 + $299/mo flat',
    accent: '#2563EB',
    highlight: true,
    rows: [
      { text: 'Done for you — by the one specialist who built it', tone: 'good' },
      { text: 'No contracts. Cancel any month', tone: 'good' },
      { text: 'One fixed price — site, chat, voice & automations', tone: 'good' },
      { text: 'Everything talks to everything, out of the box', tone: 'good' },
    ],
  },
]

const toneIcon = (tone: Cell['tone'], accent: string) => {
  if (tone === 'good') return <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" strokeWidth={3} />
  if (tone === 'bad') return <X size={14} className="text-red-400/70 shrink-0 mt-0.5" strokeWidth={3} />
  return <Minus size={14} className="shrink-0 mt-0.5" style={{ color: accent }} strokeWidth={3} />
}

export default function BundleComparison() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
      {columns.map((col, i) => (
        <motion.div
          key={col.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl p-7 flex flex-col"
          style={{
            background: col.highlight ? '#0d1424' : '#0d1117',
            border: col.highlight ? `1px solid ${col.accent}60` : '1px solid rgba(255,255,255,0.07)',
            boxShadow: col.highlight ? `0 0 60px ${col.accent}20, 0 0 0 1px ${col.accent}30` : 'none',
          }}
        >
          {col.highlight && (
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${col.accent}, transparent)` }} />
          )}
          <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: col.accent }}>{col.name}</p>
          <p className="text-white font-black text-xl tracking-tight mb-6">{col.price}</p>
          <ul className="space-y-3">
            {col.rows.map((row) => (
              <li key={row.text} className="flex items-start gap-2.5 text-sm text-white/55 leading-relaxed">
                {toneIcon(row.tone, col.accent)}
                {row.text}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}
