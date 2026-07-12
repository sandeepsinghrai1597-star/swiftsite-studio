import { TODO_PAYPAL_LINK } from './ai-systems'

// "Both markets" payments: PayPal for US/Canada/international (USD), UPI for India.
// Both start as placeholders — the site renders each button only once its ID is real,
// so nothing broken ever ships. Fill these two, and every deposit button goes live.

// PayPal deposit URL used on the AI service pages. The three website-package
// links (Starter/Business/Premium) are live in PricingPanels/ServicesOverview;
// the AI-system deposits are different amounts, so they need their own PayPal
// link. Set NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL to activate, else placeholder.
export const PAYPAL_LINK = process.env.NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL || TODO_PAYPAL_LINK

// UPI ID (VPA). Set — the UPI deposit buttons are now live for India.
export const UPI_ID = '8360901962@ybl'
export const UPI_PAYEE_NAME = 'SwiftSite Studio'

export function isUpiLive(): boolean {
  return UPI_ID.trim().length > 0
}

// UPI deep link. Amount is intentionally omitted (site prices are shown in USD) —
// the payer enters the agreed INR amount in their UPI app. `note` labels the payment.
export function buildUpiLink(note: string): string | null {
  if (!isUpiLive()) return null
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: UPI_PAYEE_NAME,
    cu: 'INR',
    tn: note,
  })
  return `upi://pay?${params.toString()}`
}
