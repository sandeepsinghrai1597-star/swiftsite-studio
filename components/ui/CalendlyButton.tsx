'use client'
import { useEffect } from 'react'
import { SITE_CONFIG } from '@/lib/config'
import { Calendar } from 'lucide-react'

interface Props {
  label?: string
  className?: string
}

export default function CalendlyButton({ label = 'Book a Free Call', className = '' }: Props) {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    document.head.appendChild(link)

    return () => {
      document.body.removeChild(script)
      document.head.removeChild(link)
    }
  }, [])

  const openCalendly = (e: React.MouseEvent) => {
    e.preventDefault()
    const calendly = (window as Window & { Calendly?: { initPopupWidget: (opts: { url: string }) => void } }).Calendly
    calendly?.initPopupWidget({ url: SITE_CONFIG.calendlyUrl })
  }

  return (
    <button onClick={openCalendly} className={className}>
      <Calendar size={16} />
      {label}
    </button>
  )
}
