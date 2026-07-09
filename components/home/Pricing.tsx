'use client'
import ServicesOverview from './ServicesOverview'
import CalendlyButton from '@/components/ui/CalendlyButton'

export default function Pricing() {
  return (
    <section className="bg-white py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-2">
          <h2 className="text-4xl font-bold text-[#0A0F2C]">Simple, Transparent Pricing</h2>
          <p className="text-[#64748B] mt-3">No hidden fees. No surprise invoices. What you see is what you pay.</p>
        </div>
      </div>
      <ServicesOverview />
      <div className="text-center pb-16 -mt-8">
        <p className="text-[#64748B] text-sm">
          Not sure which plan fits?{' '}
          <CalendlyButton
            label="Book a free 15-minute call →"
            className="text-[#2563EB] font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer inline"
          />
        </p>
      </div>
    </section>
  )
}
