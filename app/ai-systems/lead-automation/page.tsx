import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import FAQList from '@/components/ai/FAQList'
import CTASection from '@/components/home/CTASection'
import { AI_SERVICES, TODO_PAYPAL_LINK } from '@/lib/ai-systems'

const service = AI_SERVICES.find((s) => s.slug === 'lead-automation')!
const ACCENT = '#10B981'

export const metadata: Metadata = {
  title: 'Lead Rescue Automation | Missed-Call Text-Back & Follow-Up | SwiftSite Studio',
  description:
    'Missed-call text-back in 30 seconds, instant form replies, automated review requests, and appointment reminders — built once on tools you own. From $300 setup + $79/mo. No platform rental.',
  openGraph: {
    title: 'Lead Rescue Automation — Done-For-You | SwiftSite Studio',
    description:
      'Every missed call texted back in 30 seconds. Every form fill answered instantly. Every finished job asked for a review. Built once, owned by you.',
    url: 'https://swiftsitestudio.com/ai-systems/lead-automation',
  },
  alternates: { canonical: 'https://swiftsitestudio.com/ai-systems/lead-automation' },
}

const faqs = [
  {
    q: 'What actually happens when I miss a call?',
    a: 'Within 30 seconds the caller gets a text you wrote — something like "Sorry I missed you, I’m on a job. What do you need?" That one message keeps the conversation with you instead of sending the caller back to Google. You reply when your hands are free.',
  },
  {
    q: 'Will automated texts annoy my customers?',
    a: 'These messages only go to people who contacted you first — a caller, a form fill, a finished job. You write and approve every template, and each one identifies your business. Customers experience it as a fast, attentive business, not a robot.',
  },
  {
    q: 'What is n8n, and why does it matter that I own it?',
    a: 'n8n is an automation tool — it runs the small programs that react instantly when a lead calls, texts, or fills a form. Because your automations are built on it rather than inside a marketing platform’s walled garden, they’re yours. Cancel the care plan and the system keeps working; nothing is held hostage.',
  },
  {
    q: 'How do the Google review requests work?',
    a: 'After each completed job, the customer automatically gets a polite text or email with your review link, timed and worded the way you approve. More reviews means ranking higher on Google Maps, which means more calls — a compounding return from work you already did.',
  },
  {
    q: 'What’s in the monthly lead report?',
    a: 'Every lead, its source (missed call, form, review request), and what happened next — in a Google Sheet you own, updated automatically. It’s your data in your account, readable without logging into any dashboard I control.',
  },
  {
    q: 'How is this different from a $500/mo marketing bundle with a contract?',
    a: 'Platforms like Hibu One sell this exact outcome inside $500+/mo bundles with contracts — you rent the automation forever. I build the same outcome once, on tools you own, for $300 setup and a $79/mo care plan you can cancel anytime. Same rescued leads, no rental.',
  },
]

function LeadAutomationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://swiftsitestudio.com/ai-systems/lead-automation#service',
        name: 'Lead Rescue Automation for Small Business',
        serviceType: 'Lead Follow-Up Automation Setup and Management',
        provider: { '@id': 'https://swiftsitestudio.com/#business' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        description:
          'Missed-call text-back within 30 seconds, instant replies to form fills, automated Google review requests, appointment reminders, a unified lead inbox, and a monthly lead report in a Google Sheet the owner keeps.',
        offers: {
          '@type': 'Offer',
          name: 'Lead Rescue Automation Setup',
          price: '300',
          priceCurrency: 'USD',
          url: 'https://swiftsitestudio.com/ai-systems/lead-automation',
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
    title: 'We map where leads slip away',
    body: 'Missed calls, unanswered forms, no-shows, jobs finished without a review ask — we find the exact moments your business leaks, then decide together which messages should fire and when.',
  },
  {
    n: '02',
    title: 'You approve every message',
    body: 'The text-back wording, the form reply, the review request, the reminders — all written in your voice and signed off by you before anything sends. Nothing automated goes out that you haven’t read.',
  },
  {
    n: '03',
    title: 'I build it on tools you own',
    body: 'The automations run on n8n — an automation tool the client owns, not a platform you rent — and your leads log to a Google Sheet in your account. Built once, yours for good.',
  },
  {
    n: '04',
    title: 'Leads get rescued on autopilot',
    body: 'Missed calls texted back in 30 seconds, forms answered instantly, reviews requested after every job, reminders cutting no-shows — and a monthly report showing exactly what was saved.',
  },
]

export default function LeadAutomationPage() {
  return (
    <main className="bg-[#020817] pt-16">
      <LeadAutomationSchema />

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(16,185,129,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/ai-systems" className="inline-block text-white/40 hover:text-white text-sm mb-6 transition-colors">
            &larr; AI Systems
          </Link>
          <div className="max-w-3xl">
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">Lead Rescue Automation · Done For You</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-[1.08]">
              You already paid for these leads.<br />
              <span className="bg-gradient-to-r from-[#10B981] to-[#06B6D4] bg-clip-text text-transparent">Stop losing them.</span>
            </h1>
            <p className="text-white/40 text-lg leading-relaxed mb-8 max-w-xl">
              Lead rescue is {service.explainer}. Miss a call and the caller gets a text back within
              30 seconds. Someone fills your form and hears back instantly. Every finished job asks
              for a Google review. You approve every message — nothing sends without your sign-off.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8 py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] min-h-[52px]"
              >
                Get My Lead Rescue Built
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/ai-systems#audit"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
              >
                Free AI-Readiness Audit
              </Link>
            </div>
            <p className="text-white/25 text-xs mt-6">
              {service.setup} · {service.monthly} — built on n8n and Google Sheets you own. No platform rental.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">How It Works</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Find the leaks.<br />Plug every one of them.
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Four steps, all done for you. Most lead-rescue systems go live within days.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7">
                <p className="text-[#10B981] font-black text-2xl mb-4 tracking-tight">{s.n}</p>
                <p className="text-white font-bold text-base mb-2">{s.title}</p>
                <p className="text-white/40 text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 30-second window */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-14">
            <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/10 via-transparent to-transparent" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">Why 30 Seconds</p>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                  A missed call is a customer<br />mid-decision.
                </h2>
                {/* TODO_STAT_CITATION: add source before publishing a precise figure */}
                <p className="text-white/40 text-base leading-relaxed">
                  When someone calls and you don&apos;t pick up, they&apos;re standing there with a
                  problem and a phone full of your competitors. Most won&apos;t leave a voicemail —
                  they move to the next search result. A text that lands while they&apos;re still
                  deciding keeps the conversation with you. That&apos;s the whole trick: speed,
                  not spend. These are leads you already earned.
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-[#0d1424] p-6 font-mono text-sm">
                <p className="text-white/30 mb-2">2:15pm — Incoming call, missed (you&apos;re on a job)</p>
                <p className="text-white/30 mb-4">2:15pm — Auto-text sent:</p>
                <p className="text-white/80 rounded-xl bg-white/[0.04] border border-white/[0.06] px-4 py-3 mb-4">
                  &ldquo;Sorry I missed you — I&apos;m on a job right now. What do you need? I&apos;ll reply as soon as my hands are free.&rdquo;
                </p>
                <p className="text-white/30 mb-2">2:17pm — Caller replies with the job details</p>
                <ul className="space-y-2 mt-4">
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Lead stays with you, not the next Google result</li>
                  <li className="flex items-center gap-2 text-[#10B981]"><Check size={13} strokeWidth={3} /> Logged automatically to your lead sheet</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">What You Get</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Six rescues, running<br />around the clock.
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

      {/* Contrast: rent vs own */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Honest Comparison</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Rent the automation forever.<br />Or own it after week one.
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              This is the core of what Hibu One sells inside $500+/mo bundles with contracts.
              Same outcome, two very different deals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-8">
              <p className="text-white/50 text-xs font-bold uppercase tracking-[0.15em] mb-4">The bundle-and-contract model</p>
              <p className="text-white font-bold text-lg mb-5">$500+/mo, for as long as you want it to work</p>
              <ul className="space-y-3">
                {[
                  'Automation lives inside their platform',
                  'Contract terms before anything runs',
                  'Cancel and the whole system switches off',
                  'Your lead data lives in their dashboard',
                  'Paying every month for work done once',
                ].map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-white/40">
                    <X size={14} className="text-white/25 shrink-0 mt-0.5" strokeWidth={3} />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-8" style={{ background: '#0d1424', border: '1px solid rgba(16,185,129,0.4)' }}>
              <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.15em] mb-4">SwiftSite — build once, own it</p>
              <p className="text-white font-bold text-lg mb-5">$300 setup + $79/mo care, cancel anytime</p>
              <ul className="space-y-3">
                {[
                  'Built on n8n — an automation tool you own',
                  'No contract; the care plan is month-to-month',
                  'Cancel the care plan and the system keeps running',
                  'Your lead log is a Google Sheet in your account',
                  'One specialist builds it, tests it, and tunes it monthly',
                ].map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-white/70">
                    <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" strokeWidth={3} />
                    {r}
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
            style={{ background: '#0d1424', border: '1px solid rgba(16,185,129,0.4)', boxShadow: '0 0 60px rgba(16,185,129,0.12)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #10B981, transparent)' }} />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#10B981] mb-2">{service.name}</p>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-4xl font-black text-white tracking-tight">{service.setup}</span>
              <span className="text-white/40 text-sm mb-1.5">+ {service.monthly}</span>
            </div>
            <p className="text-white/40 text-sm mb-6">
              One fixed setup on tools you own, then a light monthly care plan that keeps the
              messages tuned and the report flowing. No contracts, no platform rental.
            </p>
            <ul className="space-y-3 mb-8">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#10B981]/20">
                    <Check size={10} className="text-[#10B981]" strokeWidth={3} />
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
            <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">FAQ</p>
            <h2 className="text-4xl font-black text-white tracking-tight">Lead rescue, plainly answered</h2>
          </div>
          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* Better together cross-sell */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.07] bg-[#0d1117] p-10 sm:p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/10 via-transparent to-[#2563EB]/10" />
            <div className="relative z-10">
              <p className="text-[#10B981] text-xs font-bold uppercase tracking-[0.2em] mb-3">Better Together</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                Rescue is the safety net.<br />
                The Growth System is the <span className="bg-gradient-to-r from-[#10B981] to-[#06B6D4] bg-clip-text text-transparent">whole machine.</span>
              </h2>
              <p className="text-white/40 text-base max-w-xl mx-auto mb-8">
                Add the chat agent and voice receptionist and fewer leads need rescuing in the first
                place — every call answered, every chat handled, every miss texted back, all in one
                calendar, one inbox, one monthly report. The bundle price beats buying pieces alone.
              </p>
              <Link
                href="/ai-systems"
                className="inline-flex items-center gap-2 text-[#10B981] font-bold text-sm hover:underline"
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
