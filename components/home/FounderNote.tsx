'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { BadgeCheck, MessageCircle, CalendarClock, Check } from 'lucide-react'
import { SITE_CONFIG, getWhatsAppLink } from '@/lib/config'

// Replaces the fabricated testimonials. A new studio has no real reviews yet —
// so the honest, higher-converting move is to put the actual founder front and
// centre: real name, real promise, real contact links. Everything here is true.
//
// PHOTO: to swap the monogram for a real photo, drop the file at
// /public/founder.jpg and replace the monogram <div> with:
//   <Image src="/founder.jpg" alt="Sandeep Singh Rai" width={112} height={112}
//     className="w-28 h-28 rounded-2xl object-cover border border-white/15" />
// (import Image from 'next/image')

const promises = [
  'You work directly with me — not an account manager or an offshore team.',
  'You see the design and approve it before you pay the balance.',
  "If the first design isn't right, I redesign it free until it is.",
  'You own the domain, code, and content 100% — leave anytime with everything.',
]

export default function FounderNote() {
  const whatsapp = getWhatsAppLink(
    "Hi Sandeep — I read your founder note and I'd like to talk about my website.",
  )

  return (
    <section className="bg-[#020817] py-24 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
      />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">A promise, from a person</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            The person who&rsquo;ll actually<br className="hidden sm:block" /> build your site.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/[0.08] bg-[#0d1117] p-8 sm:p-12"
        >
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {/* Monogram avatar — swap for a real photo (see note above) */}
            <div className="shrink-0">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-4xl font-black text-white border border-white/15">
                SR
              </div>
            </div>

            <div className="flex-1">
              <p className="text-white/70 text-lg leading-relaxed mb-5">
                Hi — I&rsquo;m <span className="text-white font-bold">Sandeep</span>. I started SwiftSite Studio
                because I watched small business owners get burned: $5,000 quotes, six-week timelines, and a
                &ldquo;platform&rdquo; they could never leave. That&rsquo;s not building a website — that&rsquo;s renting one.
              </p>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                I&rsquo;m building this studio&rsquo;s reputation one business at a time, which means you get something
                agency clients never do: <span className="text-white font-semibold">the founder&rsquo;s full attention,
                a real guarantee, and no risk until you&rsquo;ve seen the work.</span>
              </p>

              <div className="space-y-3 mb-8">
                {promises.map((p) => (
                  <div key={p} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-[#10B981]" strokeWidth={3} />
                    </span>
                    <p className="text-white/60 text-sm leading-relaxed">{p}</p>
                  </div>
                ))}
              </div>

              {/* Signature */}
              <div className="mb-8">
                <p className="text-white font-bold text-xl" style={{ fontFamily: 'cursive' }}>Sandeep Singh Rai</p>
                <p className="text-white/35 text-sm">Founder &amp; Builder · SwiftSite Studio</p>
              </div>

              {/* Real contact CTAs */}
              <div className="flex flex-wrap gap-3">
                <Link
                  href={SITE_CONFIG.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.03]"
                >
                  <CalendarClock size={16} /> Book a 15-min call
                </Link>
                {whatsapp && (
                  <Link
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/80 hover:text-white px-5 py-3 rounded-xl font-bold text-sm transition-all"
                  >
                    <MessageCircle size={16} /> Message me directly
                  </Link>
                )}
                <Link
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/60 hover:text-white px-5 py-3 rounded-xl font-bold text-sm transition-all"
                >
                  <BadgeCheck size={16} /> Verify me on LinkedIn
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
