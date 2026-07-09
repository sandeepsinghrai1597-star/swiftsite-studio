'use client'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: 'SwiftSite built our contractor website in 4 days. We started getting calls from Google within the first week. Best investment we made.',
    name: 'Mike R.',
    role: 'HVAC Contractor',
    location: 'Texas',
    avatar: 'M',
    color: '#2563EB',
  },
  {
    quote: 'I had no idea a website could look this good for under $600. My clients actually comment on it now. Highly recommend.',
    name: 'Sarah L.',
    role: 'Hair Salon Owner',
    location: 'Ontario',
    avatar: 'S',
    color: '#06B6D4',
  },
  {
    quote: 'Fast, professional, and they actually listened to what I wanted. Zero back-and-forth headaches.',
    name: 'James T.',
    role: 'Personal Trainer',
    location: 'California',
    avatar: 'J',
    color: '#10B981',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Testimonials</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">What business owners say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-white/[0.07] bg-[#0d1117] p-7 flex flex-col"
            >
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="#FBBF24" className="text-[#FBBF24]" />
                ))}
              </div>
              <p className="text-white/70 leading-relaxed mb-6 flex-1 italic text-sm">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-white text-sm" style={{ background: t.color + '33', border: `1px solid ${t.color}40` }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-white/35 text-xs">{t.role} · {t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
