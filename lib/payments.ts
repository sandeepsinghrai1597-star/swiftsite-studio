import { TODO_PAYPAL_LINK } from './ai-systems'

// "Both markets" payments: PayPal for US/Canada/international (USD), UPI for India.
//
// CRO note: deposit links are intentionally NOT shown on public pricing cards.
// Visitors go through the contact/quote flow first; payment options live on
// /thank-you (after an inquiry) and in the quotes Sandeep sends directly.

// PayPal deposit URL for the AI-system deposits (different amounts than the
// website packages). Set NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL to activate.
export const PAYPAL_LINK = process.env.NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL || TODO_PAYPAL_LINK

export function isPaypalLive(link: string): boolean {
  return link.startsWith('https://')
}

// Real PayPal payment links for the three website packages (fixed deposit amounts).
export const PAYPAL_PACKAGE_LINKS = [
  { name: 'Starter', deposit: '$149.50', url: 'https://www.paypal.com/ncp/payment/Q8YBL7LZHR944' },
  { name: 'Business', deposit: '$299.50', url: 'https://www.paypal.com/ncp/payment/4LHMKJJZRSY6C' },
  { name: 'Premium', deposit: '$499.50', url: 'https://www.paypal.com/ncp/payment/746BRPCWGQZEA' },
] as const

// UPI ID (VPA). Set — the UPI deposit buttons are live for India.
export const UPI_ID = '8360901962@ybl'
export const UPI_PAYEE_NAME = 'SwiftSite Studio'

export function isUpiLive(): boolean {
  return UPI_ID.trim().length > 0
}

// UPI deep link. Amount is intentionally omitted (site prices are shown in USD) —
// the payer enters the agreed INR amount in their UPI app. `note` labels the payment.
//
// Built with manual encodeURIComponent (spaces → %20) rather than URLSearchParams
// (spaces → +), because several UPI apps don't decode "+" back to a space and
// show a mangled payee name. Note: this scheme only resolves on a device with a
// UPI app installed — desktop browsers have no handler for it, which is why the
// UI must also expose the raw UPI ID to copy (see UpiPayButton).
export function buildUpiLink(note: string): string | null {
  if (!isUpiLive()) return null
  // `pa` (the VPA) is kept literal — UPI apps expect the raw "name@handle" form
  // and `@` is not a query delimiter, so it needs no encoding. Only free-text
  // fields (payee name, note) are encoded.
  const params = [
    `pa=${UPI_ID}`,
    `pn=${encodeURIComponent(UPI_PAYEE_NAME)}`,
    `cu=INR`,
    `tn=${encodeURIComponent(note)}`,
  ].join('&')
  return `upi://pay?${params}`
}
