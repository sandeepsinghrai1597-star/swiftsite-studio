import type { Metadata } from 'next'
import Link from 'next/link'
import QRCode from 'qrcode'
import { CheckCircle } from 'lucide-react'
import { PAYPAL_PACKAGE_LINKS, buildUpiLink, UPI_ID, UPI_PAYEE_NAME } from '@/lib/payments'
import UpiPayPanel from '@/components/ui/UpiPayPanel'

export const metadata: Metadata = {
  title: 'Message Received | SwiftSite Studio',
  description: 'Thanks for reaching out to SwiftSite Studio. We\'ll review your project and get back to you within 24 hours.',
  robots: { index: false, follow: false },
}

export default async function ThankYouPage() {
  const upi = buildUpiLink('SwiftSite Studio deposit')
  // Generate the UPI QR server-side (static string → no client QR dependency).
  const qrDataUrl = upi
    ? await QRCode.toDataURL(upi, { margin: 1, width: 256, errorCorrectionLevel: 'M' })
    : null

  return (
    <main className="pt-16 min-h-screen bg-[#F1F5F9] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <CheckCircle size={64} className="text-[#10B981] mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-[#0A0F2C] mb-3">We Got Your Message!</h1>
          <p className="text-[#64748B] leading-relaxed mb-6">
            Thanks for reaching out. We&apos;ll review your project details and get back to you within 24 hours.
          </p>
          <div className="bg-[#F1F5F9] rounded-xl p-5 mb-8 text-left w-full">
            <p className="font-semibold text-[#0A0F2C] text-sm mb-3">What happens next:</p>
            <ul className="space-y-2 text-sm text-[#64748B]">
              <li>✓ We review your project details (within a few hours)</li>
              <li>✓ You receive a confirmation email from us</li>
              <li>✓ We reply with a plan + timeline within 24 hours</li>
              <li>✓ You pay the 50% deposit and we start building</li>
            </ul>
          </div>
          <Link
            href="/"
            className="inline-block bg-[#2563EB] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1d4ed8] transition-all hover:scale-[1.03] mb-4"
          >
            Back to Home
          </Link>
          <p className="text-[#64748B] text-sm mt-4">
            While you wait,{' '}
            <Link href="/portfolio" className="text-[#2563EB] hover:underline font-semibold">
              browse our portfolio →
            </Link>
          </p>
        </div>

        {/* Deposit payment — deliberately here, after the inquiry, not on the
            public pricing cards. Only relevant once a plan is agreed. */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mt-6">
          <p className="font-semibold text-[#0A0F2C] text-sm mb-1">Already agreed on a package with us?</p>
          <p className="text-[#64748B] text-sm leading-relaxed mb-5">
            If we&apos;ve confirmed your plan and price, you can pay your 50% deposit here to lock in your build slot.
            If you haven&apos;t heard from us yet, hold off — we&apos;ll send you the right link with your quote.
          </p>
          <div className="space-y-2">
            <p className="text-[#64748B] text-[11px] font-semibold uppercase tracking-wide mb-1">US / Canada · PayPal</p>
            {PAYPAL_PACKAGE_LINKS.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-gray-200 hover:border-[#2563EB]/50 hover:bg-[#F8FAFC] px-4 py-3 text-sm transition-all"
              >
                <span className="font-semibold text-[#0A0F2C]">{p.name} deposit</span>
                <span className="text-[#64748B]">{p.deposit} · PayPal →</span>
              </a>
            ))}
          </div>

          {upi && qrDataUrl && (
            <div className="mt-4">
              <UpiPayPanel
                upiId={UPI_ID}
                upiLink={upi}
                qrDataUrl={qrDataUrl}
                payeeName={UPI_PAYEE_NAME}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
