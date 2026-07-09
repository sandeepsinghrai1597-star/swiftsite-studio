import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import DemoStrip from '@/components/ai/DemoStrip'
import BundleComparison from '@/components/ai/BundleComparison'
import AuditForm from '@/components/ai/AuditForm'
import FAQList from '@/components/ai/FAQList'
import CTASection from '@/components/home/CTASection'
import { AI_SERVICES, AI_POSITIONING, GEO_ADDON, GROWTH_BUNDLE, TODO_PAYPAL_LINK } from '@/lib/ai-systems'

export const metadata: Metadata = {
  title: 'AI Systems for Small Business | Done-For-You at Fixed Prices | SwiftSite Studio',
  description:
    'AI chat agents, voice receptionists, and lead-rescue automation — set up, connected, and maintained for you at fixed small-business prices. The alternative to $3,000/mo agencies and DIY AI platforms.',
  openGraph: {
    title: 'AI Systems for Small Business | Done-For-You | SwiftSite Studio',
    description:
      'One specialist builds your whole AI system — chat, phone, and follow-up — for the price of software alone. Fixed price, live in days.',
    url: 'https://swiftsitestudio.com/ai-systems',
  },
  alternates: { canonical: 'https://swiftsitestudio.com/ai-systems' },
}

const faqs = [
  {
    q: 'Will the AI say something wrong to my customers?',
    a: 'It only answers from the content you approve — your services, prices, and policies. Anything outside that, it takes a message instead of guessing. You review every script before launch, and the monthly care plan keeps it current as your business changes.',
  },
  {
    q: 'What if a customer wants to talk to a real person?',
    a: 'Then they get one. You set the handoff rules — "always offer a callback," "text me immediately for emergencies" — and the AI follows them. AI handles the routine; a human (you) is always one tap away.',
  },
  {
    q: 'What do these systems run on? Am I locked into your platform?',
    a: 'Everything is built on tools you own: automations on n8n, your AI agent’s knowledge in a private Pinecone index (a secure database the agent answers from), and your leads and reports in Google Sheets you control. There’s no proprietary platform to be trapped in — if we ever part ways, the system is yours.',
  },
  {
    q: 'How is this different from just signing up for Tidio or Synthflow myself?',
    a: 'Those are good platforms — and they leave you doing the setup, the training, the calendar wiring, and the maintenance. I do all of that for you, test it with real scenarios, and keep it tuned monthly. You get the outcome, not another piece of software to learn.',
  },
  {
    q: 'How is this different from an agency?',
    a: 'Agencies deliver done-for-you too — at $2,000–$5,000 a month with contracts and an account manager between you and the person doing the work. Here you work directly with the specialist who builds it, at a fixed price, with no contract.',
  },
  {
    q: 'How fast can my system be live?',
    a: 'Individual systems typically go live within days; the full Growth System, tested end-to-end with real call and chat scripts, usually within a week — the same speed promise as our websites.',
  },
  {
    q: 'Do I need one of your websites to buy these?',
    a: 'No. Every AI system works with the website you already have. That said, the Growth System bundle — website plus all three systems — is where the pricing works hardest for you.',
  },
]

function AISystemsSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://swiftsitestudio.com/ai-systems#service',
        name: 'Done-For-You AI Systems for Small Business',
        serviceType: 'AI Automation Services',
        provider: { '@id': 'https://swiftsitestudio.com/#business' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        description:
          'AI chat agents, AI voice receptionists, lead-rescue automation, and AI-search visibility — set up, connected, and maintained at fixed prices.',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AI Systems',
          itemListElement: [
            { '@type': 'Offer', name: 'AI Chat Agent', price: '400', priceCurrency: 'USD', url: 'https://swiftsitestudio.com/ai-systems/chat-agent' },
            { '@type': 'Offer', name: 'AI Voice Receptionist', price: '500', priceCurrency: 'USD', url: 'https://swiftsitestudio.com/ai-systems/voice-receptionist' },
            { '@type': 'Offer', name: 'Lead Rescue Automation', price: '300', priceCurrency: 'USD', url: 'https://swiftsitestudio.com/ai-systems/lead-automation' },
            { '@type': 'Offer', name: 'AI Search Visibility (GEO) Add-on', price: '199', priceCurrency: 'USD', url: 'https://swiftsitestudio.com/ai-systems#ai-search' },
            { '@type': 'Offer', name: 'The Growth System Bundle', price: '1499', priceCurrency: 'USD', url: 'https://swiftsitestudio.com/ai-systems' },
          ],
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

export default function AISystemsPage() {
  return (
    <main className="bg-[#020817] pt-16">
      <AISystemsSchema />

      {/* Hero — the Growth System bundle is the hero offer */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">AI Systems — Done For You</p>
              <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-5 leading-[1.05]">
                The third option your<br />
                <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">business deserves.</span>
              </h1>
              <p className="text-white/40 text-lg leading-relaxed mb-8 max-w-xl">
                {AI_POSITIONING.tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
                >
                  Get My System Built
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="#audit"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
                >
                  Free AI-Readiness Audit
                </Link>
              </div>
              <p className="text-white/25 text-xs mt-6">
                Built on tools you own — n8n automations, a private Pinecone knowledge base, Google Sheets reporting. No platform lock-in.
              </p>
            </div>

            {/* Bundle card */}
            <div
              className="relative rounded-2xl overflow-hidden p-8"
              style={{ background: '#0d1424', border: '1px solid rgba(37,99,235,0.4)', boxShadow: '0 0 60px rgba(37,99,235,0.15), 0 0 0 1px rgba(37,99,235,0.2)' }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #2563EB, transparent)' }} />
              <span className="inline-flex items-center gap-1.5 bg-[#2563EB] text-white text-[10px] font-black uppercase tracking-[0.15em] px-3 py-1 rounded-full mb-5">
                ★ Hero offer
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2563EB] mb-2">{GROWTH_BUNDLE.name}</p>
              <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-black text-white tracking-tight">{GROWTH_BUNDLE.setup}</span>
                <span className="text-white/40 text-sm mb-1.5">setup + {GROWTH_BUNDLE.monthly} all-in</span>
              </div>
              <p className="text-white/40 text-sm mb-6">{GROWTH_BUNDLE.tagline}</p>
              <ul className="space-y-3 mb-8">
                {GROWTH_BUNDLE.includes.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#2563EB]/20">
                      <Check size={10} className="text-[#2563EB]" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="block text-center py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.03] mb-3 bg-[#2563EB] text-white"
                style={{ boxShadow: '0 4px 24px rgba(37,99,235,0.25)' }}
              >
                Start With a Free Call →
              </Link>
              {/* TODO_PAYPAL_LINK: replace with the real PayPal deposit URL for the Growth System */}
              <a
                href={TODO_PAYPAL_LINK}
                className="block text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
              >
                Pay {GROWTH_BUNDLE.deposit} Deposit via PayPal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The three systems */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Systems</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Three systems. One job:<br />never lose a lead again.
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Each works alone with the website you already have — or together as the Growth System.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {AI_SERVICES.map((s) => (
              <div key={s.slug} className="relative rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 flex flex-col overflow-hidden group">
                <div className={`absolute inset-0 bg-gradient-to-br ${s.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10 flex flex-col flex-1">
                  <div className="text-2xl mb-4">{s.icon}</div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] mb-2" style={{ color: s.accent }}>{s.name}</p>
                  <p className="text-white font-bold text-lg mb-3 leading-snug">{s.outcome}</p>
                  <ul className="space-y-2.5 flex-1 mb-6">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/50">
                        <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: s.accent + '20' }}>
                          <Check size={10} style={{ color: s.accent }} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-white/70 font-bold text-sm mb-4">
                    {s.setup} <span className="text-white/30 font-medium">· {s.monthly}</span>
                  </p>
                  <Link
                    href={s.href}
                    className="block text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.03]"
                    style={{ border: `1px solid ${s.accent}40`, color: s.accent }}
                  >
                    See how it works →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live demo */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DemoStrip />
        </div>
      </section>

      {/* GEO add-on */}
      <section id="ai-search" className="pb-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-14">
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 via-transparent to-[#2563EB]/10" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[#8B5CF6] text-xs font-bold uppercase tracking-[0.2em] mb-3">Add-on · {GEO_ADDON.price}</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">{GEO_ADDON.hook}</h2>
                <p className="text-white/40 text-base leading-relaxed mb-6">{GEO_ADDON.description}</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[#8B5CF6] font-bold text-sm hover:underline"
                >
                  Add AI visibility to my site <ArrowRight size={14} />
                </Link>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#0d1424] p-6 font-mono text-sm">
                <p className="text-white/30 mb-3">— Someone asks ChatGPT:</p>
                <p className="text-white/80 mb-4">&ldquo;Who&apos;s the best emergency plumber near me?&rdquo;</p>
                <p className="text-white/30 mb-3">— AI assistants recommend businesses they can read:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Structured schema markup</li>
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> FAQ content that answers real questions</li>
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Entity-rich pages: who, where, what, prices</li>
                </ul>
                <p className="text-white/30 mt-4">Most local competitors have none of this. Yet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Honest Comparison</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">Two bad options.<br />And the one they leave open.</h2>
          </div>
          <BundleComparison />
        </div>
      </section>

      {/* Audit lead magnet */}
      <section id="audit" className="pb-24 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">Free — no strings</p>
            <h2 className="text-4xl font-black text-white tracking-tight mb-3">Get your free AI-readiness audit</h2>
            <p className="text-white/40 text-lg">
              Tell me where it hurts. Within 24 hours you&apos;ll get a 5-point audit: where your business is
              leaking leads, and the quickest fix for each — whether or not you hire me.
            </p>
          </div>
          <AuditForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-4xl font-black text-white tracking-tight">AI systems, plainly answered</h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      <CTASection />
    </main>
  )
}
