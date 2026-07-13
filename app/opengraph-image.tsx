import { ImageResponse } from 'next/og'

export const alt = 'SwiftSite Studio — Websites that convert, delivered in 3–5 days'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Brand share card generated at build time — replaces the missing
// /og-image.png every page previously pointed at.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #020817 0%, #0d1424 60%, #0d1117 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 48 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
            }}
          >
            ⚡
          </div>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 800 }}>
            SwiftSite <span style={{ fontWeight: 300, marginLeft: 10, color: 'rgba(255,255,255,0.65)' }}>Studio</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>
          <span>Websites that convert,</span>
          <span style={{ color: '#60a5fa' }}>delivered in 3–5 days.</span>
        </div>
        <div style={{ display: 'flex', marginTop: 44, fontSize: 30, color: 'rgba(255,255,255,0.55)' }}>
          Fixed pricing from $299 · Small businesses across the US &amp; Canada
        </div>
      </div>
    ),
    { ...size },
  )
}
