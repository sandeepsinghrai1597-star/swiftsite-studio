'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { buildUpiLink } from '@/lib/payments'

type Plan = {
  name: string; price: string; tagline: string; cta: string
  popular: boolean; accent: string; paypal: string; deposit: string; features: string[]
}

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$299',
    tagline: 'Launch your presence fast.',
    cta: 'Start Small →',
    popular: false,
    accent: '#06B6D4',
    paypal: 'https://www.paypal.com/ncp/payment/Q8YBL7LZHR944',
    deposit: '$149.50',
    features: [
      '1-page landing site',
      'Fully responsive',
      'Contact form',
      'Google Maps embed',
      'Basic SEO setup',
      '1 revision round',
      '3–5 day delivery',
    ],
  },
  {
    name: 'Business',
    price: '$599',
    tagline: 'Everything your business needs online.',
    cta: 'Grow Fast →',
    popular: true,
    accent: '#2563EB',
    paypal: 'https://www.paypal.com/ncp/payment/4LHMKJJZRSY6C',
    deposit: '$299.50',
    features: [
      '5 custom pages',
      'Mobile-first design',
      'SEO setup + sitemap',
      'Contact form + CRM',
      'Social media links',
      'Google Analytics',
      '2 revision rounds',
      '3–5 day delivery',
    ],
  },
  {
    name: 'Premium',
    price: '$999',
    tagline: 'Built to rank, built to convert.',
    cta: 'Dominate →',
    popular: false,
    accent: '#8B5CF6',
    paypal: 'https://www.paypal.com/ncp/payment/746BRPCWGQZEA',
    deposit: '$499.50',
    features: [
      'Everything in Business',
      'Professional copywriting',
      'Full SEO optimisation',
      'Google Search Console',
      'Blog setup (optional)',
      'Priority 2–3 day delivery',
      '3 revision rounds',
    ],
  },
]

export default function PricingPanels() {
  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Pricing</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">Simple Plans. Real Results.</h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">No bloated agency packages. Just what your business actually needs — at a price that makes sense.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, i) => {
            const upi = buildUpiLink(`${plan.name} deposit`)
            return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: plan.popular ? 1.02 : 1.015, transition: { duration: 0.2 } }}
              className="relative rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: plan.popular ? '#0d1424' : '#0d1117',
                border: plan.popular ? `1px solid ${plan.accent}60` : '1px solid rgba(255,255,255,0.07)',
                boxShadow: plan.popular ? `0 0 60px ${plan.accent}20, 0 0 0 1px ${plan.accent}30` : 'none',
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${plan.accent}, transparent)` }} />
              )}
              {plan.popular && (
                <div className="flex justify-center pt-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#2563EB] text-white text-[10px] font-black uppercase tracking-[0.15em] px-3 py-1 rounded-full">
                    ★ MOST POPULAR
                  </span>
                </div>
              )}

              <div className={`p-7 flex flex-col flex-1 ${plan.popular ? 'pt-4' : ''}`}>
                <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: plan.accent }}>{plan.name}</p>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-5xl font-black text-white tracking-tight">{plan.price}</span>
                  <span className="text-white/30 text-sm mb-2">/ site</span>
                </div>
                <p className="text-white/40 text-sm mb-7">{plan.tagline}</p>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-white/70">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: plan.accent + '20' }}>
                        <Check size={10} style={{ color: plan.accent }} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="block text-center py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.03] mb-3"
                  style={plan.popular
                    ? { background: plan.accent, color: '#fff', boxShadow: `0 4px 24px ${plan.accent}40` }
                    : { border: `1px solid ${plan.accent}40`, color: plan.accent, background: 'transparent' }
                  }
                >
                  {plan.cta}
                </Link>

                <a
                  href={plan.paypal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
                >
                  Pay {plan.deposit} Deposit via PayPal
                </a>

                {upi && (
                  <a
                    href={upi}
                    className="block text-center py-3 mt-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] border border-white/15 hover:border-white/30 text-white/80 hover:text-white hover:bg-white/5"
                  >
                    Pay via UPI · India
                  </a>
                )}
              </div>
            </motion.div>
            )
          })}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">
          Not sure which plan?{' '}
          <Link href="/contact" className="text-[#2563EB] hover:underline font-semibold">
            Tell us about your project →
          </Link>
        </p>
      </div>
    </section>
  )
}
