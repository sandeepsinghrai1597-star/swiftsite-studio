'use client'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import CalendlyButton from './CalendlyButton'
import { getWhatsAppLink } from '@/lib/config'

export default function FloatingCTA() {
  // Renders only once a WhatsApp number is set in lib/config.ts — until then
  // just the Book-a-Call button shows, exactly as before.
  const wa = getWhatsAppLink()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-xl font-semibold text-sm hover:brightness-110 transition-all hover:scale-105"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
      )}
      <CalendlyButton
        label="Book a Free Call"
        className="flex items-center gap-2 bg-[#2563EB] text-white px-5 py-3 rounded-full shadow-xl font-semibold text-sm hover:bg-[#1d4ed8] transition-all hover:scale-105"
      />
    </motion.div>
  )
}
