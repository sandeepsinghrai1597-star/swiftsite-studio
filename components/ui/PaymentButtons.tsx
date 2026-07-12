import { PAYPAL_LINK, buildUpiLink } from '@/lib/payments'

// "Both markets" deposit buttons. PayPal always renders (US/Canada/international,
// USD) — same placeholder behavior as before until the real PayPal URL is set.
// The UPI button (India) appears only once a UPI ID is configured in lib/payments.ts,
// so nothing broken ships to US visitors in the meantime.
type Props = {
  deposit: string
  note: string
  variant?: 'stacked' | 'inline'
}

export default function PaymentButtons({ deposit, note, variant = 'stacked' }: Props) {
  const upi = buildUpiLink(note)

  if (variant === 'inline') {
    return (
      <>
        <a
          href={PAYPAL_LINK}
          className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
        >
          Pay {deposit} Deposit via PayPal
        </a>
        {upi && (
          <a
            href={upi}
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] border border-white/15 hover:border-white/30 text-white/80 hover:text-white hover:bg-white/5"
          >
            Pay via UPI · India
          </a>
        )}
      </>
    )
  }

  return (
    <div className="space-y-3 mb-3">
      <a
        href={PAYPAL_LINK}
        className="block text-center py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] bg-[#FFC439] hover:bg-[#f0b72e] text-[#003087]"
      >
        Pay {deposit} Deposit via PayPal
      </a>
      {upi && (
        <a
          href={upi}
          className="block text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] border border-white/15 hover:border-white/30 text-white/80 hover:text-white hover:bg-white/5"
        >
          Pay via UPI · India
        </a>
      )}
    </div>
  )
}
