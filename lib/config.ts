export const SITE_CONFIG = {
  calendlyUrl: 'https://calendly.com/sandeepsinghrai1597',
  email: 'sandeepsinghrai1597@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sandeep-singh-bba278327/',
  siteName: 'SwiftSite Studio',
  siteUrl: 'https://swiftsite-studio.vercel.app',

  // WhatsApp Business number in international format, digits only (no "+"/spaces).
  // Set — every WhatsApp button on the site is now live.
  whatsappNumber: '916909603692',
  whatsappDefaultMessage:
    "Hi SwiftSite — I'd like to know more about getting my website + AI system built.",
}

// Builds a click-to-chat WhatsApp (wa.me) link, or null when no number is set
// yet — callers should render nothing in that case so no broken link ships.
export function getWhatsAppLink(message?: string): string | null {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '')
  if (!num) return null
  const text = encodeURIComponent(message ?? SITE_CONFIG.whatsappDefaultMessage)
  return `https://wa.me/${num}?text=${text}`
}
