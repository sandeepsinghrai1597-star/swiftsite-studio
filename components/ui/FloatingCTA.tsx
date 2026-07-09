'use client'
import { motion } from 'framer-motion'
import CalendlyButton from './CalendlyButton'

export default function FloatingCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <CalendlyButton
        label="Book a Free Call"
        className="flex items-center gap-2 bg-[#2563EB] text-white px-5 py-3 rounded-full shadow-xl font-semibold text-sm hover:bg-[#1d4ed8] transition-all hover:scale-105"
      />
    </motion.div>
  )
}
