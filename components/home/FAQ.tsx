'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'How long does it take to build my website?', a: 'Most websites are delivered within 3–5 business days after we receive all your content and details. Premium packages are prioritised at 2–3 days.' },
  { q: 'Do I need to provide content?', a: 'You fill out a simple onboarding form. If you need copywriting, our Premium package includes it — or add it as an upgrade.' },
  { q: "What if I don't like the design?", a: "Every package includes revision rounds. We don't stop until you love it — and if it doesn't look great, we redo it free." },
  { q: 'How do I pay?', a: '50% deposit upfront to start, 50% on final delivery. We accept PayPal and Wise. No surprise invoices.' },
  { q: 'Will my website work on mobile phones?', a: 'Yes. Every website we build is fully responsive and tested on all devices before delivery.' },
  { q: 'Do you offer ongoing support?', a: 'Yes. We offer monthly maintenance packages starting at $99/month — updates, backups, and priority support.' },
  { q: 'Can you help me get found on Google?', a: 'Our Premium package includes full SEO setup, Google Search Console, and an action plan. We also offer an SEO Audit as an add-on.' },
  { q: "I'm in the US or Canada — can you help me?", a: 'Absolutely. We work remotely with clients across North America every day.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">FAQ</p>
          <h2 className="text-4xl font-black text-white tracking-tight">Frequently asked questions</h2>
        </div>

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
      </div>
    </section>
  )
}
