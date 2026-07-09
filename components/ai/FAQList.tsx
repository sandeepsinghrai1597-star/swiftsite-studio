'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

// Same accordion styling as the homepage FAQ, but takes its items as a prop
// so the AI-systems and industry pages can supply their own questions.
export default function FAQList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="rounded-2xl border overflow-hidden transition-all"
          style={{ borderColor: open === i ? 'rgba(37,99,235,0.4)' : 'rgba(255,255,255,0.07)', background: '#0d1117' }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left"
            aria-expanded={open === i}
          >
            <span className="font-semibold text-white/90 pr-4 text-sm sm:text-base">{faq.q}</span>
            <ChevronDown
              size={18}
              className="shrink-0 text-[#2563EB] transition-transform duration-300"
              style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
            />
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-5 text-white/40 text-sm leading-relaxed border-t border-white/[0.05] pt-3">{faq.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
