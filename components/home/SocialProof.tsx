'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1500
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { value: 50, suffix: '+', label: 'Websites Delivered' },
  { value: 5, suffix: ' Days', label: 'Average Turnaround' },
  { value: 100, suffix: '%', label: 'Satisfaction Rate' },
]

export default function SocialProof() {
  return (
    <section className="bg-[#F1F5F9] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#64748B] text-sm font-semibold uppercase tracking-widest mb-4">Trusted by businesses across</p>
        <p className="text-[#0A0F2C] font-bold text-base mb-12 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {['Texas', 'California', 'Florida', 'Ontario', 'British Columbia', 'New York'].map((s, i, arr) => (
            <span key={s}>{s}{i < arr.length - 1 ? <span className="text-[#2563EB] mx-1">·</span> : ''}</span>
          ))}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-[#0A0F2C] mb-1">
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-[#64748B] text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
