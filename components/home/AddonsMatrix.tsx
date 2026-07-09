'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const addons = [
  { id: 'logo',   icon: '🎨', name: 'Logo Design',          price: '$99',    desc: 'A clean, professional logo delivered with source files.' },
  { id: 'page',   icon: '📄', name: 'Extra Page',           price: '$99',    desc: 'Add any additional page to your existing package.' },
  { id: 'maint',  icon: '🔧', name: 'Monthly Maintenance',  price: '$99/mo', desc: 'Updates, backups, uptime monitoring and priority support.' },
  { id: 'seo',    icon: '🔍', name: 'SEO Audit Report',     price: '$149',   desc: 'In-depth keyword + competitor analysis with an action plan.' },
  { id: 'copy',   icon: '✍️', name: 'Extra Copywriting',    price: '$149',   desc: 'Professional conversion copy for additional pages.' },
  { id: 'speed',  icon: '⚡', name: 'Speed Optimisation',   price: '$79',    desc: 'Image compression, caching, and Core Web Vitals tuning.' },
]

export default function AddonsMatrix() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (id: string) =>
    setSelected((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id])

  const totalItems = selected.map((id) => addons.find((a) => a.id === id)!)
  const total = totalItems.reduce((sum, a) => {
    const num = parseFloat(a.price.replace(/[^0-9.]/g, ''))
    return sum + num
  }, 0)

  return (
    <section className="bg-[#020817] pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Add-Ons</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">Customize your package</h2>
          <p className="text-white/40 text-sm">Click to select the extras you need. See your total instantly.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {addons.map((addon) => {
            const active = selected.includes(addon.id)
            return (
              <motion.button
                key={addon.id}
                onClick={() => toggle(addon.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative text-left rounded-2xl border p-6 transition-all duration-200 cursor-pointer w-full"
                style={{
                  background: active ? 'rgba(37,99,235,0.08)' : '#0d1117',
                  borderColor: active ? 'rgba(37,99,235,0.6)' : 'rgba(255,255,255,0.07)',
                  boxShadow: active ? '0 0 24px rgba(37,99,235,0.15)' : 'none',
                }}
              >
                {/* Toggle indicator */}
                <div
                  className="absolute top-4 right-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
                  style={{ borderColor: active ? '#2563EB' : 'rgba(255,255,255,0.2)', background: active ? '#2563EB' : 'transparent' }}
                >
                  {active && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-white text-[10px] font-black">✓</motion.span>}
                </div>

                <div className="text-2xl mb-3">{addon.icon}</div>
                <p className="text-white font-bold text-base mb-0.5">{addon.name}</p>
                <p className="font-black mb-2" style={{ color: active ? '#60a5fa' : '#2563EB' }}>{addon.price}</p>
                <p className="text-white/35 text-xs leading-relaxed">{addon.desc}</p>
              </motion.button>
            )
          })}
        </div>

        {/* Live total bar */}
        <AnimatePresence>
          {selected.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="sticky bottom-6 rounded-2xl border border-[#2563EB]/40 bg-[#0d1424] backdrop-blur-sm p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_0_40px_rgba(37,99,235,0.2)]"
            >
              <div>
                <p className="text-white/50 text-xs mb-1">Selected add-ons: {selected.length}</p>
                <p className="text-white font-bold text-lg">
                  Add-ons total: <span className="text-[#60a5fa]">${total.toFixed(0)}</span>
                  {totalItems.some(a => a.price.includes('/mo')) && <span className="text-white/30 text-sm"> + /mo</span>}
                </p>
              </div>
              <Link
                href={`/contact?addons=${selected.join(',')}`}
                className="shrink-0 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                Add to my quote →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
