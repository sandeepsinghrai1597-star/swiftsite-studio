import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import MissedRevenueCalculator from '@/components/ai/MissedRevenueCalculator'
import FAQList from '@/components/ai/FAQList'
import CTASection from '@/components/home/CTASection'
import { AI_SERVICES, TODO_PAYPAL_LINK } from '@/lib/ai-systems'

const service = AI_SERVICES.find((s) => s.slug === 'voice-receptionist')!
const ACCENT = '#06B6D4'

export const metadata: Metadata = {
  title: 'AI Voice Receptionist | Every Call Answered, Flat Monthly Price | SwiftSite Studio',
  description:
    'A 24/7 AI phone receptionist that answers every call, qualifies the lead, books the job, and texts you a summary. Set up and tested for you — from $500 setup + $199/mo flat, no per-call fees.',
  openGraph: {
    title: 'AI Voice Receptionist — Done-For-You | SwiftSite Studio',
    description:
      'Never send another customer to voicemail. An AI receptionist answers, qualifies, and books 24/7 — one flat monthly price, no per-minute billing.',
    url: 'https://swiftsitestudio.com/ai-systems/voice-receptionist',
  },
  alternates: { canonical: 'https://swiftsitestudio.com/ai-systems/voice-receptionist' },
}

const faqs = [
  {
    q: 'Will callers know they’re talking to an AI?',
    a: 'Modern AI voices are natural enough that most callers simply get their question answered and their booking made. The greeting is one you approve — and anyone who asks for a person immediately gets your handoff rule: an instant text to you, a forwarded call, or a promised callback time.',
  },
  {
    q: 'What if it can’t answer a caller’s question?',
    a: 'It only answers from the scripts and information you approve. Anything outside that, it takes a detailed message and texts it to you straight away — it never bluffs a customer.',
  },
  {
    q: 'Is $199/mo really flat? No per-call or per-minute charges?',
    a: 'Flat means flat. Whether your phone rings 40 times or 400 times this month, the price is the same. That’s a deliberate contrast with answering services and AI platforms that bill per call or per minute, where a busy month becomes a billing surprise.',
  },
  {
    q: 'How does it book appointments into my calendar?',
    a: 'During setup I connect it to the calendar you already use — Google Calendar, Calendly, or most common booking tools. You decide which slots it may fill. The caller gets an SMS confirmation, and you get a text summary of every call.',
  },
  {
    q: 'What happens to spam and robocalls?',
    a: 'They get filtered automatically. Real callers get a receptionist; robocallers get nowhere. You stop paying attention — and stop paying, full stop — for junk calls.',
  },
  {
    q: 'How is this different from Synthflow or Retell — can’t I build this myself?',
    a: 'Those platforms are what serious builders use — and they expect you to design the call flows, write the prompts, and wire your calendar through their API yourself. I deliver it pre-configured and tested with real call scripts for your business, then keep it tuned monthly. You get a working receptionist, not a construction kit.',
  },
]

function VoiceReceptionistSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://swiftsitestudio.com/ai-systems/voice-receptionist#service',
        name: 'AI Voice Receptionist for Small Business',
        serviceType: 'AI Phone Answering Service Setup and Management',
        provider: { '@id': 'https://swiftsitestudio.com/#business' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        description:
          'A 24/7 AI phone receptionist that answers every call, qualifies leads, answers FAQs, books appointments, sends SMS confirmations, and texts the owner a summary of every call. Flat monthly pricing.',
        offers: {
          '@type': 'Offer',
          name: 'AI Voice Receptionist Setup',
          price: '500',
          priceCurrency: 'USD',
          url: 'https://swiftsitestudio.com/ai-systems/voice-receptionist',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

const steps = [
  {
    n: '01',
    title: 'We write your call scripts together',
    body: 'Greeting, qualifying questions, FAQ answers, booking rules, handoff triggers — drafted for your business and approved by you before a single customer hears them.',
  },
  {
    n: '02',
    title: 'I wire it into your world',
    body: 'Your phone number, your calendar, your SMS confirmations. I test it with real call scenarios — the awkward ones included — before it goes live.',
  },
  {
    n: '03',
    title: 'It answers every single call',
    body: 'Nights, weekends, mid-job, both lines ringing at once — every caller gets answered, qualified, and booked. Spam gets filtered before it wastes a second of anyone’s time.',
  },
  {
    n: '04',
    title: 'You stay in control',
    body: 'A text summary after every call, urgent calls escalated to you instantly by your own rules, and a monthly review where we tune anything you want changed.',
  },
]

export default function VoiceReceptionistPage() {
  return (
    <main className="bg-[#020817] pt-16">
      <VoiceReceptionistSchema />

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(6,182,212,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/ai-systems" className="inline-block text-white/40 hover:text-white text-sm mb-6 transition-colors">
            &larr; AI Systems
          </Link>
          <div className="max-w-3xl">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">AI Voice Receptionist · Done For You</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-[1.08]">
              Voicemail loses jobs.<br />
              <span className="bg-gradient-to-r from-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">This answers every call.</span>
            </h1>
            <p className="text-white/40 text-lg leading-relaxed mb-8 max-w-xl">
              Meet your new receptionist — {service.explainer}. It answers every call, qualifies the
              lead, books the job into your calendar, and texts you a summary. AI handles the routine;
              a human — you — is always one tap away, by rules you set.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
              >
                Get My Receptionist Built
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#calculator"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
              >
                What Do Missed Calls Cost You?
              </Link>
            </div>
            <p className="text-white/25 text-xs mt-6">
              {service.setup} · {service.monthly} — no per-call fees, no per-minute meters, no contracts.
            </p>
          </div>
        </div>
      </section>

      {/* The problem: missed calls walk */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-14">
            <div className="absolute inset-0 bg-gradient-to-br from-[#06B6D4]/10 via-transparent to-transparent" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Quiet Leak</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                  Callers don&apos;t leave voicemails.<br />They call your competitor.
                </h2>
                {/* TODO_STAT_CITATION: add source before publishing a precise figure */}
                <p className="text-white/40 text-base leading-relaxed">
                  Most missed business calls end up in voicemail — and callers who hit voicemail
                  typically don&apos;t wait for a callback. They go straight back to Google and dial
                  the next business on the list. You never hear the phone ring, you never see the
                  lead, and the job quietly goes to whoever picked up. Answering every call isn&apos;t
                  a nicety; it&apos;s the cheapest revenue you&apos;ll ever protect.
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#0d1424] p-6 font-mono text-sm">
                <p className="text-white/30 mb-3">— Tuesday, 7:42pm. Your phone rings.</p>
                <p className="text-white/80 mb-4">&ldquo;Hi, do you handle emergency call-outs? How soon could someone come by?&rdquo;</p>
                <p className="text-white/30 mb-3">— With voicemail:</p>
                <p className="text-white/50 mb-4 flex items-start gap-2"><X size={14} className="text-red-400 shrink-0 mt-0.5" strokeWidth={3} /> Caller hangs up, dials the next result on Google.</p>
                <p className="text-white/30 mb-3">— With the AI receptionist:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Call answered on the second ring</li>
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Lead qualified, job booked for 8am</li>
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> SMS confirmation to caller, summary to you</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section id="calculator" className="pb-24 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">Run Your Own Numbers</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              What are missed calls<br />actually costing you?
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Slide your own numbers in. Even rescuing one job a month usually covers the receptionist.
            </p>
          </div>
          <MissedRevenueCalculator />
        </div>
      </section>

      {/* How it works */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              From your scripts to<br />a phone that never rings out.
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Four steps, all done for you — tested with real call scripts before launch.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7">
                <p className="text-[#06B6D4] font-black text-2xl mb-4 tracking-tight">{s.n}</p>
                <p className="text-white font-bold text-base mb-2">{s.title}</p>
                <p className="text-white/40 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">What You Get</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              A full-time receptionist&apos;s job.<br />Around the clock.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.features.map((f) => (
              <div key={f} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-6 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: ACCENT + '20' }}>
                  <Check size={11} style={{ color: ACCENT }} strokeWidth={3} />
                </span>
                <p className="text-white/70 text-sm leading-relaxed font-medium">{f}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contrast */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Honest Comparison</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Three ways to answer your phone.<br />Only one is flat, done, and yours.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8 flex flex-col">
              <p className="text-white/50 text-xs font-bold uppercase tracking-[0.15em] mb-4">Answering services</p>
              <p className="text-white font-bold text-lg mb-3">Smith.ai-style plans: $95&ndash;$800/mo</p>
              <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
                Human-staffed services bill by the call or the minute, with overage charges when your
                phone gets busy — which is exactly when you can least predict the bill. A good month
                for your business becomes a surprise on your invoice.
              </p>
              <p className="text-white/30 text-xs flex items-start gap-2">
                <X size={13} className="text-red-400/70 shrink-0 mt-0.5" strokeWidth={3} />
                Per-call and per-minute billing that grows with your success
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8 flex flex-col">
              <p className="text-white/50 text-xs font-bold uppercase tracking-[0.15em] mb-4">DIY AI platforms</p>
              <p className="text-white font-bold text-lg mb-3">Synthflow, Retell: powerful, unassembled</p>
              <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
                The platforms behind modern voice AI expect you to design the call flows, write the
                prompts, and wire your calendar through their API yourself. If you don&apos;t enjoy
                debugging webhooks at midnight, the software alone isn&apos;t the product you need.
              </p>
              <p className="text-white/30 text-xs flex items-start gap-2">
                <X size={13} className="text-red-400/70 shrink-0 mt-0.5" strokeWidth={3} />
                You do the setup, the testing, and the maintenance
              </p>
            </div>
            <div className="rounded-2xl p-8 flex flex-col" style={{ background: '#0d1424', border: '1px solid rgba(6,182,212,0.4)' }}>
              <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.15em] mb-4">SwiftSite — done for you</p>
              <p className="text-white font-bold text-lg mb-3">Pre-configured, tested, one flat price</p>
              <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
                I build it on the best tools, test it with real call scripts for your business, and
                hand you a working receptionist at {service.monthly.replace('from ', '')} — flat.
                Busy month, quiet month: same price, every call answered.
              </p>
              <p className="text-white/60 text-xs flex items-start gap-2">
                <Check size={13} className="text-[#10B981] shrink-0 mt-0.5" strokeWidth={3} />
                One flat monthly price. No meters, no overages, no lock-in.
              </p>
            </div>
          </div>
          {/* TODO_STAT_CITATION: add source before publishing a precise figure */}
          <p className="text-white/30 text-sm text-center max-w-2xl mx-auto mt-10">
            And the fourth option — hiring a human receptionist — typically starts around a
            $2,800+/mo salary before benefits, for one shift a day, five days a week. The AI works
            all three shifts, every day, for a fraction of one.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl overflow-hidden p-8 sm:p-10"
            style={{ background: '#0d1424', border: '1px solid rgba(6,182,212,0.4)', boxShadow: '0 0 60px rgba(6,182,212,0.12)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #06B6D4, transparent)' }} />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#06B6D4] mb-2">{service.name}</p>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-4xl font-black text-white tracking-tight">{service.setup}</span>
              <span className="text-white/40 text-sm mb-1.5">+ {service.monthly}</span>
            </div>
            <p className="text-white/40 text-sm mb-6">
              One fixed setup, then a flat monthly price no matter how many calls come in.
              Scripts approved by you, tuned monthly. No contracts.
            </p>
            <ul className="space-y-3 mb-8">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#06B6D4]/20">
                    <Check size={10} className="text-[#06B6D4]" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            {/* TODO_PAYPAL_LINK: replace with real PayPal URL */}
            <a
              href={TODO_PAYPAL_LINK}
              className="block text-center py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] mb-3 bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
            >
              Pay {service.deposit} Deposit via PayPal
            </a>
            <Link href="/contact" className="block text-center text-white/50 hover:text-white text-sm font-semibold transition-colors py-2">
              Or start with a free call &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-4xl font-black text-white tracking-tight">Voice receptionists, plainly answered</h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* Better together cross-sell */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#06B6D4]/10 via-transparent to-[#2563EB]/10" />
            <div className="relative z-10">
              <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-3">Better Together</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                The phone is one door.<br />
                The Growth System covers <span className="bg-gradient-to-r from-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">all of them.</span>
              </h2>
              <p className="text-white/40 text-base max-w-xl mx-auto mb-8">
                Add the chat agent and lead-rescue automation and every channel — calls, website
                chat, missed calls, form fills — lands in one calendar and one lead inbox, with one
                monthly report. The bundle price beats buying the pieces separately.
              </p>
              <Link
                href="/ai-systems"
                className="inline-flex items-center gap-2 text-[#06B6D4] font-bold text-sm hover:underline"
              >
                See the Growth System bundle <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
