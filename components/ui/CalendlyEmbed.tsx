'use client'
import { useEffect } from 'react'
import { SITE_CONFIG } from '@/lib/config'

export default function CalendlyEmbed() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div
      className="calendly-inline-widget w-full rounded-2xl overflow-hidden border border-gray-200"
      data-url={`${SITE_CONFIG.calendlyUrl}?hide_gdpr_banner=1`}
      style={{ minWidth: '320px', height: '700px' }}
    />
  )
}
