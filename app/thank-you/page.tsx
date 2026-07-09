import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Message Received | SwiftSite Studio',
  description: 'Thanks for reaching out to SwiftSite Studio. We\'ll review your project and get back to you within 24 hours.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <main className="pt-16 min-h-screen bg-[#F1F5F9] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 max-w-lg w-full text-center">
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
    </main>
  )
}
