'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

// HONEST framing: we're a new studio with no client results yet, so these are
// illustrative example builds — the exact system we'd build for each business
// type — NOT fabricated client metrics. The "before" is the real, common problem;
// the "after" is what we actually deliver. Capability tags are true product
// capabilities and delivery promises, not invented outcome numbers.
const studies = [
  {
    industry: 'Dental Clinic',
    headline: 'Turn after-hours calls into booked appointments',
    before: 'Outdated site, phone rings out after hours, no way to book online — every missed call is a patient lost to the clinic down the road.',
    after: 'A fast 5-page site plus an AI chat agent that answers questions and books appointments 24/7, straight into your calendar.',
    tags: ['24/7 online booking', 'AI chat agent', 'Live in ~4 days'],
    accent: '#2563EB',
  },
  {
    industry: 'Roofing Contractor',
    headline: 'Never lose a job to a missed call again',
    before: "You're on the roof all day and inbound calls go to voicemail — most callers never leave a message, they just call the next guy.",
    after: 'An AI voice receptionist answers every call and fires an instant SMS follow-up, so a lead is captured while you keep working.',
    tags: ['AI voice receptionist', 'Instant SMS follow-up', 'Zero apps to learn'],
    accent: '#F59E0B',
  },
  {
    industry: 'Salon & Spa',
    headline: 'Get found on Google, not just Instagram',
    before: 'No real website — relying on Instagram alone and losing walk-ins to competitors who show up on Google with reviews and booking.',
    after: 'An SEO-ready site, Google Business Profile setup, and online booking so new clients can find you and book in a couple of taps.',
    tags: ['SEO-ready build', 'Google Profile setup', 'Online booking'],
    accent: '#EC4899',
  },
]

export default function CaseStudies() {
  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(37,99,235,0.06) 0%, transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">How it works for you</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Built for the way you actually get customers.
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            A pretty website that doesn&rsquo;t ring your phone is a business card. Here&rsquo;s exactly what the system is designed to do for businesses like yours.
          </p>
        </div>

        {/* Honesty note — turns "new studio" into a trust signal instead of hiding it */}
        <div className="flex justify-center mb-12">
          <p className="text-center text-white/35 text-xs max-w-2xl border border-white/[0.06] rounded-full px-4 py-2 inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
            Straight talk: we&rsquo;re a new studio, so these are example builds — not client stats. Your first results become the real story.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {studies.map((s, i) => (
            <motion.article
              key={s.industry}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 flex flex-col group hover:border-white/[0.14] transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className="text-xs font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full"
                  style={{ color: s.accent, backgroundColor: `${s.accent}12`, border: `1px solid ${s.accent}25` }}
                >
                  {s.industry}
                </span>
                <span className="text-white/25 text-[10px] font-bold uppercase tracking-[0.12em] border border-white/10 rounded-full px-2 py-0.5">
                  Example build
                </span>
              </div>

              <h3 className="text-white font-bold text-xl leading-snug mb-5">{s.headline}</h3>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex gap-2.5">
                  <span className="text-white/25 font-bold shrink-0 w-12">Before</span>
                  <p className="text-white/40 leading-relaxed">{s.before}</p>
                </div>
                <div className="flex gap-2.5">
                  <span className="font-bold shrink-0 w-12" style={{ color: s.accent }}>After</span>
                  <p className="text-white/55 leading-relaxed">{s.after}</p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-5 border-t border-white/[0.06]">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg text-white/60"
                    style={{ backgroundColor: `${s.accent}10`, border: `1px solid ${s.accent}20` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-bold transition-colors"
          >
            See the kind of site you&rsquo;ll get <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
