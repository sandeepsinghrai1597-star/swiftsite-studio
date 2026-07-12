'use client'
import { motion } from 'framer-motion'
import { ShieldCheck, KeyRound, Lock, ServerCog, FileCheck, Ban } from 'lucide-react'

// Platform competitors lock customers in (GoDaddy/Wix/Web.com hosting, Hibu owns the site
// if you cancel). Ownership + no-lock-in is our sharpest trust wedge — say it explicitly.
const items = [
  {
    icon: KeyRound,
    title: 'You Own Everything',
    body: 'Domain, code, content, images — 100% yours from day one. Leave anytime and take it all with you. No hostage websites.',
    accent: '#2563EB',
  },
  {
    icon: Ban,
    title: 'No Contracts. No Lock-In.',
    body: 'No 12-month agreements, no cancellation fees, no "platform" you can never leave. Monthly add-ons cancel with one email.',
    accent: '#F59E0B',
  },
  {
    icon: ShieldCheck,
    title: 'Redo-It-Free Guarantee',
    body: "If the first design doesn't feel right, we redesign it free. You approve the site before the final payment — not after.",
    accent: '#10B981',
  },
  {
    icon: Lock,
    title: 'SSL & Security Included',
    body: 'HTTPS encryption, secure forms, and spam protection on every build. No "security add-on" upsells.',
    accent: '#06B6D4',
  },
  {
    icon: ServerCog,
    title: '99.9% Uptime Hosting',
    body: 'Deployed on modern edge infrastructure with global CDN — the same class of hosting Fortune 500 sites run on.',
    accent: '#8B5CF6',
  },
  {
    icon: FileCheck,
    title: 'Privacy-Ready Forms',
    body: 'Consent checkboxes, privacy policy page, and data handling set up correctly for US & Canadian visitors.',
    accent: '#EC4899',
  },
]

export default function GuaranteeTrust() {
  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 0%, rgba(16,185,129,0.05) 0%, transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">Zero-Risk Promise</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Built on trust.<br />
            <span className="bg-gradient-to-r from-[#10B981] to-[#06B6D4] bg-clip-text text-transparent">Backed in writing.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            Big platforms rent you a website. Big agencies bill you by the hour. We do neither — here&rsquo;s what you can hold us to.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 group hover:border-white/[0.14] transition-colors duration-300"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${item.accent}15`, border: `1px solid ${item.accent}30` }}
                >
                  <Icon size={20} style={{ color: item.accent }} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
