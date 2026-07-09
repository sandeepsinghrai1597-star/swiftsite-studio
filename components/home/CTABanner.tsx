'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="bg-[#2563EB] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-3"
        >
          Limited Spots Available Each Month
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-white mb-4"
        >
          Ready to Get Your Website?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-lg mb-8"
        >
          Join 50+ businesses who chose SwiftSite Studio. Get a free quote in minutes — we reply within 24 hours.
        </motion.p>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#0A0F2C] px-8 py-4 rounded-lg font-bold text-base hover:bg-gray-100 transition-all hover:scale-[1.03]"
        >
          Reserve Your Spot Today →
        </Link>
      </div>
    </section>
  )
}
