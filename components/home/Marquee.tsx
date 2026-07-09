'use client'

const clients = [
  'ProFix Plumbing', 'Luxe Hair Studio', 'Casa Bella Dining',
  'Peak Performance', 'Metro Realty', 'Summit HVAC',
  'Bright Dental Co.', 'Urban Fitness Lab', 'Coastal Law Group',
  'The Bake House', 'Swift Auto Care', 'Prestige Events',
]

export default function Marquee() {
  return (
    <div className="bg-[#020817] border-y border-white/[0.05] py-5 overflow-hidden">
      <p className="text-center text-white/20 text-xs uppercase tracking-[0.2em] mb-4 font-semibold">Trusted by businesses across North America</p>
      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020817] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020817] to-transparent z-10" />

        <div className="flex animate-[marquee_28s_linear_infinite] whitespace-nowrap">
          {[...clients, ...clients].map((name, i) => (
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
