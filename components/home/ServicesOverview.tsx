'use client'
import { motion } from 'framer-motion'
import { Zap, Globe, Star, Check } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import Link from 'next/link'

// Replace these with your real PayPal payment links from paypal.com → Pay & Get Paid → Payment Links
const PAYPAL_LINKS = {
  starter: 'https://www.paypal.com/ncp/payment/Q8YBL7LZHR944',
  business: 'https://www.paypal.com/ncp/payment/4LHMKJJZRSY6C',
  premium: 'https://www.paypal.com/ncp/payment/746BRPCWGQZEA',
}

const services = [
  {
    icon: Zap,
    title: 'Starter Landing Page',
    price: 'Starting at $299',
    description: 'One powerful page designed to convert visitors into customers. Perfect for new businesses or promotional campaigns.',
    features: ['Fully responsive', 'Fast loading', 'Contact form', 'Google Maps embed', '1 revision round'],
    popular: false,
    paypalLink: PAYPAL_LINKS.starter,
    deposit: '$149.50',
  },
  {
    icon: Globe,
    title: 'Business Website',
    price: 'Starting at $599',
    description: 'A complete 5-page website that tells your story, showcases your services, and makes it easy for customers to reach you.',
    features: ['5 pages', 'Mobile-first design', 'Basic SEO setup', 'Contact form', 'Social media links', '2 revision rounds'],
    popular: true,
    paypalLink: PAYPAL_LINKS.business,
    deposit: '$299.50',
  },
  {
    icon: Star,
    title: 'Premium Package',
    price: 'Starting at $999',
    description: 'Our flagship package — a 5-page website with professional copywriting and full SEO setup to help you rank on Google.',
    features: ['Everything in Business', 'Professional copywriting', 'SEO optimization', 'Google Analytics setup', 'Priority delivery', '3 revision rounds'],
    popular: false,
    paypalLink: PAYPAL_LINKS.premium,
    deposit: '$499.50',
  },
]

export default function ServicesOverview() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>What We Build</SectionLabel>
          <h2 className="text-4xl font-bold text-[#0A0F2C]">Everything Your Business Needs Online</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border-2 p-8 flex flex-col ${
                s.popular
                  ? 'border-[#2563EB] shadow-xl shadow-[#2563EB]/10'
                  : 'border-gray-100 hover:border-[#2563EB]/30'
              } transition-all`}
            >
              {s.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${s.popular ? 'bg-[#2563EB]' : 'bg-[#F1F5F9]'}`}>
                <s.icon size={22} className={s.popular ? 'text-white' : 'text-[#2563EB]'} />
              </div>
              <h3 className="text-xl font-bold text-[#0A0F2C] mb-1">{s.title}</h3>
              <p className="text-[#2563EB] font-bold text-lg mb-3">{s.price}</p>
              <p className="text-[#64748B] text-sm leading-relaxed mb-6">{s.description}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#0A0F2C]">
                    <Check size={16} className="text-[#10B981] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`block text-center py-3 rounded-lg font-semibold text-sm transition-all hover:scale-[1.03] ${
                  s.popular
                    ? 'bg-[#2563EB] text-white hover:bg-[#1d4ed8]'
                    : 'border-2 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white'
                }`}
              >
                Get Started
              </Link>
              {'paypalLink' in s && s.paypalLink && (
                <a
                  href={s.paypalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087] py-3 rounded-lg font-bold text-sm transition-all hover:scale-[1.03]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#003087"><path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/></svg>
                  Pay {s.deposit} Deposit via PayPal
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
