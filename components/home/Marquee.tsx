'use client'

// Honest positioning — these are the TYPES of local business we build for,
// not a claim of existing clients. No invented company names or fake logos.
const industries = [
  'Plumbers', 'HVAC & Heating', 'Roofers', 'Electricians',
  'Dental Clinics', 'Hair & Beauty Salons', 'Med Spas', 'Chiropractors',
  'Personal Trainers', 'Real Estate Agents', 'Law Firms', 'Accountants',
  'Cafés & Restaurants', 'Auto Repair', 'Landscapers', 'Cleaning Services',
]

export default function Marquee() {
  return (
    <div className="bg-[#020817] border-y border-white/[0.05] py-5 overflow-hidden">
      <p className="text-center text-white/20 text-xs uppercase tracking-[0.2em] mb-4 font-semibold">
        Built for local businesses across the US &amp; Canada
      </p>
      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020817] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020817] to-transparent z-10" />

        <div className="flex animate-[marquee_34s_linear_infinite] whitespace-nowrap">
          {[...industries, ...industries].map((name, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-8 text-white/25 font-semibold text-sm tracking-wide hover:text-white/50 transition-colors cursor-default">
              <span className="w-1 h-1 rounded-full bg-[#2563EB]/60" />
              {name}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
