'use client'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { PhoneCall, Play } from 'lucide-react'
import { DEMO_PHONE_PLACEHOLDER } from '@/lib/ai-systems'

// Chat is below the fold everywhere it's used — load it lazily, with a
// placeholder matching its exact height so nothing shifts.
const DemoChat = dynamic(() => import('@/components/ai/DemoChat'), {
  ssr: false,
  loading: () => (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] h-[480px] flex items-center justify-center">
      <p className="text-white/25 text-sm">Loading demo…</p>
    </div>
  ),
})

export default function DemoStrip() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      {/* Pitch + voice sample */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">Try it yourself</p>
        <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4 leading-tight">
          Don&apos;t take my word for it.<br />
          <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Talk to one.</span>
        </h3>
        <p className="text-white/40 text-base leading-relaxed mb-6">
          This is a live demo agent for a fictional dental clinic. Ask it to book you in, quote a price,
          or leave a message after hours — the same jobs it would do on your site, trained on your business instead.
        </p>

        <ul className="space-y-2.5 mb-8">
          {[
            'Books appointments while you sleep',
            'Quotes from your real price list — never guesses',
            'Hands off to a human by rules you set',
          ].map((t) => (
            <li key={t} className="flex items-center gap-2.5 text-sm text-white/60">
              <span className="text-[#10B981]">✓</span> {t}
            </li>
          ))}
        </ul>

        {/* Voice sample card */}
        <div className="rounded-2xl border border-white/[0.07] bg-[#0d1424] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#2563EB]/15 flex items-center justify-center">
              <PhoneCall size={16} className="text-[#2563EB]" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Hear the voice receptionist</p>
              {/* TODO_DEMO_PHONE: replace placeholder with the real demo line number */}
              <p className="text-white/35 text-xs">Call the demo line: {DEMO_PHONE_PLACEHOLDER} <span className="text-white/20">(coming soon)</span></p>
            </div>
          </div>
          {/* TODO_VOICE_SAMPLE: drop a real recording at /public/ai-systems/voice-sample.mp3 and remove `disabled` */}
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] border border-white/[0.06] px-4 py-3">
            <button
              type="button"
              disabled
              aria-label="Play voice agent sample (sample coming soon)"
              className="w-8 h-8 rounded-full bg-[#2563EB]/30 flex items-center justify-center text-white/40 cursor-not-allowed shrink-0"
            >
              <Play size={13} />
            </button>
            <div className="flex-1 h-1 rounded-full bg-white/10" aria-hidden />
            <span className="text-white/25 text-xs shrink-0">Sample call — coming soon</span>
            <audio preload="none" aria-hidden className="hidden">
              {/* <source src="/ai-systems/voice-sample.mp3" type="audio/mpeg" /> */}
            </audio>
          </div>
        </div>
      </motion.div>

      {/* The chat itself */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <DemoChat />
      </motion.div>
    </div>
  )
}
