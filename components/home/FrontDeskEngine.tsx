'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

// The "eat our own cooking" trust play. The six systems below are the real
// AI Front Desk that runs SwiftSite itself (see /ai-front-desk). Three of them
// are the exact client-facing systems we install; three are the internal ops
// engine — shown here to prove the whole thing is built and running, not a promise.
type EngineSystem = {
  n: string
  icon: string
  name: string
  body: string
  stack: string[]
  tag: 'install' | 'internal'
}

const systems: EngineSystem[] = [
  {
    n: '01',
    icon: '🎯',
    name: 'Lead Engine',
    body: 'Scans your market, scores every local business by how much they’re leaking leads, and lines up the best-fit prospects — the same radar we run on our own pipeline.',
    stack: ['n8n', 'Google Places', 'Gemini scoring'],
    tag: 'internal',
  },
  {
    n: '02',
    icon: '💬',
    name: 'Chat & WhatsApp Agent',
    body: 'A trained agent that answers questions, quotes from your real price list, and books the job — on your site and on WhatsApp. Full booking conversations tested end-to-end before launch.',
    stack: ['WhatsApp Cloud API', 'Pinecone knowledge', 'n8n'],
    tag: 'install',
  },
  {
    n: '03',
    icon: '📞',
    name: 'Voice Receptionist',
    body: 'Answers every call day or night, triages the caller, books into your calendar, and texts you the summary. Natural voice, your script, your handoff rules.',
    stack: ['Voice AI', 'Calendar sync', 'SMS'],
    tag: 'install',
  },
  {
    n: '04',
    icon: '⚡',
    name: 'Lead Rescue & Outreach',
    body: 'Texts back every missed call in 30 seconds, replies to every form instantly, and drafts personal follow-ups at scale — so no lead ever goes cold.',
    stack: ['n8n', 'Claude / Gemini', 'Twilio'],
    tag: 'install',
  },
  {
    n: '05',
    icon: '🚀',
    name: 'Onboarding Pipeline',
    body: 'Turns one intake form into a trained AI: a private FAQ knowledge base and a voice script, ready in hours. It’s exactly how we spin up your system so fast.',
    stack: ['Pinecone', 'n8n', 'Google Sheets'],
    tag: 'internal',
  },
  {
    n: '06',
    icon: '📊',
    name: 'Ops, Retention & Rails',
    body: 'Weekly reports, renewal reminders, and review + referral asks run themselves — with billing and paperwork on clean, compliant rails (Stripe / UPI).',
    stack: ['n8n', 'Google Sheets', 'Stripe / UPI'],
    tag: 'internal',
  },
]

const TAGS = {
  install: { label: 'We install this for you', color: '#06B6D4' },
  internal: { label: 'We run this ourselves', color: '#8B5CF6' },
} as const

export default function FrontDeskEngine() {
  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden border-t border-white/[0.04]">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#8B5CF6] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Engine Room</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            We don’t just sell the system.<br />
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              We run our own business on it.
            </span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            Six connected systems find our leads, book our calls, onboard our clients, and keep them.
            Three of them are the exact ones we install for you — the other three are how we deliver in days,
            not months. Every one is built and test-run before it touches a customer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systems.map((s, i) => {
            const tag = TAGS[s.tag]
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 flex flex-col group hover:border-white/[0.14] transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl" aria-hidden>{s.icon}</span>
                  <span className="text-white/15 font-black text-2xl tracking-tight">{s.n}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{s.name}</h3>
                <p className="text-white/45 text-sm leading-relaxed mb-5 flex-1">{s.body}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {s.stack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-semibold text-white/45 bg-white/[0.04] border border-white/[0.07] rounded-md px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] mt-auto"
                  style={{ color: tag.color }}
                >
                  <CheckCircle2 size={13} strokeWidth={2.5} />
                  {tag.label}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/ai-systems"
            className="group inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] hover:border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base transition-all min-h-[52px]"
          >
            See the systems we install for you
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
