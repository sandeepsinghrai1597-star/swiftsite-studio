'use client'
import { motion } from 'framer-motion'

// Day-by-day transparency: agencies hide behind "6–8 week timelines" — we show exactly what happens each day.
const days = [
  {
    day: 'Day 1',
    title: 'Kickoff & Strategy',
    body: 'A 20-minute call (or a simple questionnaire). We lock in your goals, pages, offer, and the one action visitors should take.',
    accent: '#2563EB',
  },
  {
    day: 'Day 2',
    title: 'Copy & Structure',
    body: 'We write every headline and section for conversion — not lorem ipsum. You approve the message before design starts.',
    accent: '#06B6D4',
  },
  {
    day: 'Day 3',
    title: 'Design & Build',
    body: 'Your site is designed and built simultaneously — custom, mobile-first, and tested on real devices as it comes together.',
    accent: '#8B5CF6',
  },
  {
    day: 'Day 4',
    title: 'Your Review Round',
    body: 'You get a private preview link. Request changes in plain English — revisions are included, not invoiced.',
    accent: '#F59E0B',
  },
  {
    day: 'Day 5',
    title: 'Launch & Handoff',
    body: 'We connect your domain, submit to Google, and record a walkthrough video so you know how everything works.',
    accent: '#10B981',
  },
]

export default function DeliveryTimeline() {
  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(6,182,212,0.06) 0%, transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">The 5-Day Sprint</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Watch your website happen.<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Day by day.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            No black-box &ldquo;we&rsquo;ll get back to you&rdquo; process. Here&rsquo;s exactly what happens after you say go.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[22px] left-[10%] right-[10%] h-px bg-gradient-to-r from-[#2563EB]/40 via-[#8B5CF6]/40 to-[#10B981]/40" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {days.map((d, i) => (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Node */}
                <div className="hidden lg:flex justify-center mb-6">
                  <div
                    className="w-11 h-11 rounded-full border flex items-center justify-center text-sm font-black text-white bg-[#0d1117] relative z-10"
                    style={{ borderColor: `${d.accent}50`, boxShadow: `0 0 24px ${d.accent}25` }}
                  >
                    {i + 1}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-6 h-full group hover:border-white/[0.14] transition-colors duration-300">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: d.accent }}>{d.day}</p>
                  <h3 className="text-white font-bold text-base mb-2">{d.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{d.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="text-center text-white/30 text-sm mt-10">
          Larger sites (Business & Premium) follow the same sprint — just with more pages per day. Worst case: 7 days.
        </p>
      </div>
    </section>
  )
}
