'use client'
import { useEffect } from 'react'

export default function ElevenLabsAgent() {
  useEffect(() => {
    import('@elevenlabs/convai-widget-embed').then(() => {
      if (!document.querySelector('elevenlabs-convai')) {
        const el = document.createElement('elevenlabs-convai')
        el.setAttribute('agent-id', 'agent_0901kw1hwh3yfjfv6x4ejvptc86z')
        document.body.appendChild(el)
      }
    })
  }, [])

  return null
}
