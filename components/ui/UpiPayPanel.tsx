'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Copy, Check, Smartphone } from 'lucide-react'

// Device-agnostic UPI collection. A bare `upi://` link only resolves on a phone
// with a UPI app installed — on desktop it does nothing. So we surface three
// paths at once:
//   • QR code  → scan from any phone (works on desktop, the common case)
//   • UPI ID   → copy-paste into GPay / PhonePe / Paytm / BHIM
//   • deep link → one tap when the visitor is already on their phone
// The QR data URL is generated server-side (the UPI string is static) and
// passed in, so there's no client-side QR dependency to ship.
type Props = {
  upiId: string
  upiLink: string
  qrDataUrl: string
  payeeName: string
}

export default function UpiPayPanel({ upiId, upiLink, qrDataUrl, payeeName }: Props) {
  const [copied, setCopied] = useState(false)

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked (e.g. insecure context) — the ID is still visible to type manually */
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <p className="font-semibold text-[#0A0F2C] text-sm mb-1">Pay via UPI · India</p>
      <p className="text-[#64748B] text-xs leading-relaxed mb-4">
        Scan the QR with any UPI app, or copy the UPI ID below. Enter the agreed ₹ amount in your app.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 items-start">
        {/* QR — scannable from a phone even when viewing on a laptop */}
        <div className="rounded-lg bg-white border border-gray-200 p-2 shrink-0">
          <Image
            src={qrDataUrl}
            alt={`UPI QR code to pay ${payeeName}`}
            width={128}
            height={128}
            unoptimized
            className="w-32 h-32"
          />
        </div>

        <div className="flex-1 w-full space-y-3">
          {/* Copyable UPI ID — the desktop fallback */}
          <div>
            <p className="text-[#64748B] text-[11px] font-semibold uppercase tracking-wide mb-1">UPI ID</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 rounded-lg bg-[#F1F5F9] border border-gray-200 px-3 py-2 text-sm text-[#0A0F2C] break-all">
                {upiId}
              </code>
              <button
                type="button"
                onClick={copyId}
                aria-label="Copy UPI ID"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 hover:border-[#2563EB]/50 hover:bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0A0F2C] transition-all"
              >
                {copied ? <Check size={15} className="text-[#10B981]" /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Deep link — one tap on mobile */}
          <a
            href={upiLink}
            className="sm:hidden flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-4 py-2.5 text-sm font-semibold transition-all"
          >
            <Smartphone size={15} /> Open my UPI app
          </a>
          <p className="hidden sm:block text-[#94A3B8] text-[11px] leading-relaxed">
            On your phone? Open this page there to tap straight through to your UPI app.
          </p>
        </div>
      </div>
    </div>
  )
}
