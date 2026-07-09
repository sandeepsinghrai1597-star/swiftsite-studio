import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import DemoStrip from '@/components/ai/DemoStrip'
import FAQList from '@/components/ai/FAQList'
import CTASection from '@/components/home/CTASection'
import { AI_SERVICES, TODO_PAYPAL_LINK } from '@/lib/ai-systems'

const service = AI_SERVICES.find((s) => s.slug === 'chat-agent')!
const ACCENT = '#2563EB'

export const metadata: Metadata = {
  title: 'AI Chat Agent for Small Business | Done-For-You from $400 | SwiftSite Studio',
  description:
    'A website chat agent trained on your own content — answers questions, captures leads, and books appointments 24/7. Set up, tested, and retrained monthly for you. From $400 setup + $99/mo.',
  openGraph: {
    title: 'AI Chat Agent — Done-For-You | SwiftSite Studio',
    description:
      'Your website answers questions, captures leads, and books appointments around the clock — trained on your business, maintained for you, at a fixed price.',
    url: 'https://swiftsitestudio.com/ai-systems/chat-agent',
  },
  alternates: { canonical: 'https://swiftsitestudio.com/ai-systems/chat-agent' },
}

const faqs = [
  {
    q: 'What exactly is an AI chat agent?',
    a: 'It’s a chat window on your website that answers like a trained employee, because it learns from your own pages, prices, and FAQs. Visitors ask a question, get a real answer instantly, and can book an appointment or leave their details — day or night.',
  },
  {
    q: 'Will it make things up or say something wrong to my customers?',
    a: 'No. It answers only from the content you approve — your services, prices, and policies, stored in a private Pinecone knowledge index (a secure database the agent answers from). Anything outside that, it takes a message instead of guessing. You review every script before launch.',
  },
  {
    q: 'What happens when someone wants a real person?',
    a: 'They get one. You set the handoff rules — "always offer a callback," "text me immediately for urgent jobs" — and the agent follows them. AI handles the routine; a human (you) is always one tap away.',
  },
  {
    q: 'How is this different from signing up for Tidio or another chat platform myself?',
    a: 'Those platforms are genuinely capable — and they leave you doing the setup, the training, the guardrails, and the integrations. I do all of that for you, test it against real customer questions, and retrain it monthly as your business changes. You get the outcome, not another tool to learn.',
  },
  {
    q: 'What does the $99/mo care plan actually cover?',
    a: 'Training updates whenever your services or prices change, tuning of the lead-capture flows, and a monthly retraining pass so the agent stays accurate. You also get a monthly review — you see what it answered and adjust anything you don’t like.',
  },
  {
    q: 'Do I own it, or am I renting your platform?',
    a: 'You own it. The automations run on n8n, the knowledge lives in your private Pinecone index, and your leads log to a Google Sheet you control. If we ever part ways, the system stays with you — no platform rental, no lock-in.',
  },
]

function ChatAgentSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://swiftsitestudio.com/ai-systems/chat-agent#service',
        name: 'AI Chat Agent for Small Business',
        serviceType: 'AI Chatbot Setup and Management',
        provider: { '@id': 'https://swiftsitestudio.com/#business' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        description:
          'A website chat agent trained on your own content — answers questions, captures leads 24/7, books appointments, and hands off to a human by owner-set rules. Set up and maintained for you.',
        offers: {
          '@type': 'Offer',
          name: 'AI Chat Agent Setup',
          price: '400',
          priceCurrency: 'USD',
          url: 'https://swiftsitestudio.com/ai-systems/chat-agent',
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
    title: 'It learns your business',
    body: 'I train the agent on your own content — services, prices, policies, FAQs — stored in a private knowledge index only your agent can read. It never answers from the open internet.',
  },
  {
    n: '02',
    title: 'You approve everything',
    body: 'Before launch you review the greeting, the answers, and the handoff rules. If you wouldn’t say it to a customer, the agent doesn’t say it either.',
  },
  {
    n: '03',
    title: 'It works your website 24/7',
    body: 'Visitors get instant answers, leads get captured, and appointments land on your calendar — including the 11pm browsers your competitors never hear from.',
  },
  {
    n: '04',
    title: 'You get the lead, instantly',
    body: 'Every captured lead pings you on WhatsApp, SMS, or email the moment it happens, and logs to a Google Sheet you own. Monthly retraining keeps it sharp as your business changes.',
  },
]

const diyRows = [
  'Writing and structuring the training content',
  'Setting guardrails so it never guesses',
  'Wiring the calendar and lead notifications',
  'Testing against real customer questions',
  'Retraining when prices or services change',
]

export default function ChatAgentPage() {
  return (
    <main className="bg-[#020817] pt-16">
      <ChatAgentSchema />

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/ai-systems" className="inline-block text-white/40 hover:text-white text-sm mb-6 transition-colors">
            &larr; AI Systems
          </Link>
          <div className="max-w-3xl">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">AI Chat Agent · Done For You</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-[1.08]">
              Your website books jobs<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">while you sleep.</span>
            </h1>
            <p className="text-white/40 text-lg leading-relaxed mb-8 max-w-xl">
              A chat agent trained on your own content — {service.explainer}. It answers questions,
              captures the lead, and books the appointment at 2am just as happily as at 2pm.
              You approve every script; a human — you — is always one tap away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
              >
                Get My Chat Agent Built
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
              >
                Try the Live Demo
              </Link>
            </div>
            <p className="text-white/25 text-xs mt-6">
              {service.setup} · {service.monthly} — built on tools you own. No platform rental, no lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              From your content to<br />booked appointments.
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Four steps — and I do all of them. Most chat agents are live within days.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7">
                <p className="text-[#2563EB] font-black text-2xl mb-4 tracking-tight">{s.n}</p>
                <p className="text-white font-bold text-base mb-2">{s.title}</p>
                <p className="text-white/40 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live demo */}
      <section id="demo" className="pb-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DemoStrip />
        </div>
      </section>

      {/* Features */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">What You Get</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Every lead answered.<br />Every answer approved by you.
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

      {/* Contrast: DIY platforms vs done-for-you */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Honest Comparison</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              The software exists.<br />The setup is the job.
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              Platforms like Tidio&apos;s Lyro sell this as self-serve software — genuinely powerful.
              Agencies will run it for you at $3,000/month. SwiftSite is the third option:
              done-for-you, at a fixed small-business price, by one specialist.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8">
              <p className="text-white/50 text-xs font-bold uppercase tracking-[0.15em] mb-4">DIY chat platform</p>
              <p className="text-white font-bold text-lg mb-5">You buy the software. Then the work starts.</p>
              <ul className="space-y-3">
                {diyRows.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-white/40">
                    <X size={14} className="text-white/25 shrink-0 mt-0.5" strokeWidth={3} />
                    {r} — <span className="text-white/60 font-semibold">you</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-8" style={{ background: '#0d1424', border: '1px solid rgba(37,99,235,0.4)' }}>
              <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.15em] mb-4">SwiftSite — done for you</p>
              <p className="text-white font-bold text-lg mb-5">Same outcome. Zero of the work on your desk.</p>
              <ul className="space-y-3">
                {diyRows.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-white/70">
                    <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" strokeWidth={3} />
                    {r} — <span className="text-white font-semibold">done for you</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl overflow-hidden p-8 sm:p-10"
            style={{ background: '#0d1424', border: '1px solid rgba(37,99,235,0.4)', boxShadow: '0 0 60px rgba(37,99,235,0.15)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #2563EB, transparent)' }} />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2563EB] mb-2">{service.name}</p>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-4xl font-black text-white tracking-tight">{service.setup}</span>
              <span className="text-white/40 text-sm mb-1.5">+ {service.monthly}</span>
            </div>
            <p className="text-white/40 text-sm mb-6">
              One fixed setup, then a care plan that covers training updates, lead-capture flows, and
              monthly retraining. No contracts.
            </p>
            <ul className="space-y-3 mb-8">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#2563EB]/20">
                    <Check size={10} className="text-[#2563EB]" strokeWidth={3} />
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
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-4xl font-black text-white tracking-tight">Chat agents, plainly answered</h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* Better together cross-sell */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/10 via-transparent to-[#06B6D4]/10" />
            <div className="relative z-10">
              <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Better Together</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                Chat catches the browsers.<br />
                The Growth System catches <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">everyone.</span>
              </h2>
              <p className="text-white/40 text-base max-w-xl mx-auto mb-8">
                Pair the chat agent with the voice receptionist and lead-rescue automation and every
                channel — website, phone, missed calls, forms — feeds one calendar and one lead inbox.
                The bundle price works harder than buying the pieces alone.
              </p>
              <Link
                href="/ai-systems"
                className="inline-flex items-center gap-2 text-[#2563EB] font-bold text-sm hover:underline"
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
