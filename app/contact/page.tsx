import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import CalendlyEmbed from '@/components/ui/CalendlyEmbed'
import { Mail, Clock, Shield, MessageSquare } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/config'
import { absoluteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Get a Free Quote | SwiftSite Studio',
  description: "Ready to get your business website? Fill out our quick form or book a free 15-minute call. We'll get back to you within 24 hours. Starting at $299.",
  openGraph: {
    title: 'Get a Free Quote | SwiftSite Studio',
    description: "Tell us about your business. We'll get back to you within 24 hours.",
    url: absoluteUrl('/contact'),
  },
  alternates: { canonical: absoluteUrl('/contact') },
}

const trust = [
  { icon: Mail, label: 'Email Us', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  { icon: Clock, label: 'Response Time', value: 'Within 24 hours', href: null },
  { icon: Shield, label: 'Our Guarantee', value: '50/50 payment. Love it or we redo it free.', href: null },
  { icon: MessageSquare, label: 'No pressure', value: 'Just a quick conversation — zero sales tactics.', href: null },
]

export default function ContactPage() {
  return (
    <main className="bg-[#020817] pt-16">

      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-4">Get Started</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-5 leading-[1.05]">
            Let&apos;s Build Your<br />
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Website</span>
          </h1>
          <p className="text-white/40 text-lg">
            Fill out the form below — or book a free 15-minute call directly in our calendar. No obligation.
          </p>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-black text-white mb-6">What happens next?</h2>
            <div className="space-y-4">
              {[
                { step: '01', title: 'Fill out the form', desc: 'Tell us about your business and what you need.' },
                { step: '02', title: 'We reply in 24 hrs', desc: 'You get a clear plan and price — no vague estimates.' },
                { step: '03', title: 'Pay 50% to start', desc: 'We begin immediately. Most sites launch in 3–5 days.' },
                { step: '04', title: 'You approve & go live', desc: 'Pay the balance, and your site goes live. Done.' },
              ].map((s) => (
                <div key={s.step} className="flex gap-4 rounded-2xl border border-white/[0.06] bg-[#0d1117] p-5">
                  <div className="text-[#2563EB] font-black text-xs mt-0.5 shrink-0">{s.step}</div>
                  <div>
                    <p className="text-white font-bold text-sm mb-0.5">{s.title}</p>
                    <p className="text-white/35 text-xs leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 space-y-3">
              {trust.slice(0, 2).map((t) => (
                <div key={t.label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/10 flex items-center justify-center shrink-0">
                    <t.icon size={16} className="text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs font-medium">{t.label}</p>
                    {t.href ? (
                      <a href={t.href} className="text-[#60a5fa] text-sm hover:underline">{t.value}</a>
                    ) : (
                      <p className="text-white/80 text-sm">{t.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-white/[0.07] bg-[#0d1117] p-8">
              <h2 className="text-xl font-black text-white mb-6">Tell us about your project</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Calendly */}
      <section className="py-24 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Book a Call</p>
            <h2 className="text-4xl font-black text-white mb-3">Prefer to Talk First?</h2>
            <p className="text-white/40">
              Pick a time that works for you. Free 15-minute call. Zero pressure.
            </p>
          </div>
          <CalendlyEmbed />
        </div>
      </section>
    </main>
  )
}
