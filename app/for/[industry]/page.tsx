import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import FAQList from '@/components/ai/FAQList'
import CTASection from '@/components/home/CTASection'
import { INDUSTRIES, getIndustry, AI_SERVICES, GROWTH_BUNDLE, TODO_PAYPAL_LINK } from '@/lib/ai-systems'

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry: slug } = await params
  const industry = getIndustry(slug)
  if (!industry) return {}
  const title = `AI Systems for ${industry.label} | Never Miss Another Lead | SwiftSite Studio`
  return {
    title,
    description: industry.pain,
    openGraph: {
      title,
      description: industry.pain,
      url: `https://swiftsitestudio.com/for/${industry.slug}`,
    },
    alternates: { canonical: `https://swiftsitestudio.com/for/${industry.slug}` },
  }
}

function IndustrySchema({ industry }: { industry: NonNullable<ReturnType<typeof getIndustry>> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `https://swiftsitestudio.com/for/${industry.slug}#service`,
        name: `AI Systems for ${industry.label}`,
        serviceType: 'AI Automation Services',
        provider: { '@id': 'https://swiftsitestudio.com/#business' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
        ],
        description: industry.pain,
        url: `https://swiftsitestudio.com/for/${industry.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: industry.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry: slug } = await params
  const industry = getIndustry(slug)
  if (!industry) notFound()

  return (
    <main className="bg-[#020817] pt-16">
      <IndustrySchema industry={industry} />

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/ai-systems"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm font-medium transition-colors mb-8"
          >
            <ArrowLeft size={15} /> AI Systems
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: industry.accent }}>
                For {industry.label}
              </p>
              <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-[1.08]">
                {industry.headline}
              </h1>
              <p className="text-white/40 text-lg leading-relaxed mb-8 max-w-xl">
                {industry.pain}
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
                  href="/ai-systems#audit"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 text-white/70 hover:text-white px-8 py-4 rounded-xl font-semibold text-base transition-all hover:bg-white/5 min-h-[52px]"
                >
                  Free AI-Readiness Audit
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/[0.07]">
              <Image
                src={industry.heroImage}
                alt={industry.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* The system, mapped to their day */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: industry.accent }}>
              How It Works
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
              The system, mapped<br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">to your day.</span>
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Three pieces, each doing one job for your {industry.business} — around the clock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {industry.system.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 flex flex-col">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm mb-5"
                  style={{ background: `${industry.accent}20`, color: industry.accent }}
                >
                  {i + 1}
                </span>
                <h3 className="text-white font-bold text-lg mb-3 leading-snug">{step.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scenario */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl overflow-hidden p-8 sm:p-12"
            style={{ background: '#0d1424', border: `1px solid ${industry.accent}40` }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${industry.accent}, transparent)` }} />
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-5" style={{ color: industry.accent }}>
              {industry.scenario.title}
            </p>
            <p className="text-white/70 text-lg sm:text-xl leading-relaxed">
              {industry.scenario.body}
            </p>
          </div>
        </div>
      </section>

      {/* Growth System offer strip */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-2xl overflow-hidden p-8 sm:p-10"
            style={{ background: '#0d1424', border: '1px solid rgba(37,99,235,0.4)', boxShadow: '0 0 60px rgba(37,99,235,0.12)' }}
          >
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #2563EB, transparent)' }} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">{GROWTH_BUNDLE.name}</p>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-black text-white tracking-tight">{GROWTH_BUNDLE.setup}</span>
                  <span className="text-white/40 text-sm mb-1.5">setup + {GROWTH_BUNDLE.monthly} all-in</span>
                </div>
                <p className="text-white/40 text-base mb-6">{GROWTH_BUNDLE.tagline}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/ai-systems"
                    className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-6 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.03]"
                  >
                    See the full system <ArrowRight size={14} />
                  </Link>
                  {/* TODO_PAYPAL_LINK: replace with real PayPal URL */}
                  <a
                    href={TODO_PAYPAL_LINK}
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
                  >
                    Pay {GROWTH_BUNDLE.deposit} Deposit via PayPal
                  </a>
                </div>
              </div>
              <ul className="space-y-3">
                {GROWTH_BUNDLE.includes.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-[#2563EB]/20">
                      <Check size={10} className="text-[#2563EB]" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industry FAQ */}
      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: industry.accent }}>FAQ</p>
            <h2 className="text-4xl font-black text-white tracking-tight">
              Answers for {industry.label.toLowerCase()}
            </h2>
          </div>
          <FAQList faqs={industry.faqs} />
        </div>
      </section>

      {/* Cross-links to the three service pages */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/40 text-sm font-medium mb-5">Want just one piece? Each system works on its own.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {AI_SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={s.href}
                className="group rounded-2xl border border-white/[0.07] bg-[#0d1117] p-5 transition-all hover:border-white/20"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{s.icon}</span>
                  <p className="font-bold text-sm" style={{ color: s.accent }}>{s.shortName}</p>
                </div>
                <p className="text-white/40 text-xs leading-relaxed mb-3">{s.outcome}</p>
                <p className="text-white/70 text-xs font-bold group-hover:text-white transition-colors">
                  {s.setup} · {s.monthly} →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
