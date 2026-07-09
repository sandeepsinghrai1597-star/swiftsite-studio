'use client'
import { motion } from 'framer-motion'
import { ClipboardList, Wrench, Eye, Rocket } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const steps = [
  {
    num: '01',
    icon: ClipboardList,
    title: 'Tell Us Your Vision',
    description: "Fill out our quick form. We'll learn about your business, your goals, and what you need.",
  },
  {
    num: '02',
    icon: Wrench,
    title: 'We Get to Work',
    description: "Our team starts building immediately. No waiting weeks for a 'discovery phase.'",
  },
  {
    num: '03',
    icon: Eye,
    title: 'Review & Refine',
    description: "We send you a live preview link. You tell us any changes. We apply them fast.",
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Go Live',
    description: "Approve the final design, complete payment, and your site is live. Done.",
  },
]

export default function HowItWorks() {
  return (
    <section className="bg-[#0A0F2C] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>The Process</SectionLabel>
          <h2 className="text-4xl font-bold text-white">From First Message to Live Website in Days</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="text-7xl font-black text-white/5 absolute -top-4 left-1/2 -translate-x-1/2 select-none">{step.num}</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-[#2563EB]/20 border border-[#2563EB]/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon size={24} className="text-[#2563EB]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
