'use client'
import Link from 'next/link'
import { Zap, Mail, MessageCircle } from 'lucide-react'
import { SITE_CONFIG, getWhatsAppLink } from '@/lib/config'
import CalendlyButton from '@/components/ui/CalendlyButton'

export default function Footer() {
  return (
    <footer className="bg-[#020817] border-t border-white/[0.06] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-3">
              <Zap className="text-[#2563EB]" size={22} fill="#2563EB" />
              <span>SwiftSite <span className="font-light">Studio</span></span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Your Website. Delivered in Days.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-[#2563EB] mb-4">Navigation</h3>
            <div className="flex flex-col gap-3">
              {[
                { href: '/services', label: 'Services' },
                { href: '/ai-systems', label: 'AI Systems' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="text-white/60 hover:text-white transition-colors text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-[#2563EB] mb-4">AI Systems</h3>
            <div className="flex flex-col gap-3">
              {[
                { href: '/ai-systems/chat-agent', label: 'AI Chat Agent' },
                { href: '/ai-systems/voice-receptionist', label: 'AI Voice Receptionist' },
                { href: '/ai-systems/lead-automation', label: 'Lead Rescue Automation' },
                { href: '/for/dentists', label: 'For Dentists' },
                { href: '/for/contractors', label: 'For Contractors' },
                { href: '/for/salons', label: 'For Salons & Spas' },
                { href: '/for/real-estate', label: 'For Real Estate' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="text-white/60 hover:text-white transition-colors text-sm">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-[#2563EB] mb-4">Contact</h3>
            <div className="flex flex-col gap-3">
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
                <Mail size={16} /> {SITE_CONFIG.email}
              </a>
              {getWhatsAppLink() && (
                <a
                  href={getWhatsAppLink()!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
                >
                  <MessageCircle size={16} /> WhatsApp us
                </a>
              )}
              <CalendlyButton
                label="Book a free call"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm bg-transparent border-0 p-0 cursor-pointer text-left"
              />
              <div className="flex gap-4 mt-2">
                <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/60 hover:text-white transition-colors text-sm font-semibold">LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-white/40 text-sm">
          © 2026 {SITE_CONFIG.siteName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
