export default function SeoSection() {
  return (
    <section className="bg-[#020817] py-20 border-t border-white/[0.04]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">
              Affordable Web Design for Small Business in the US & Canada
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              SwiftSite Studio specialises in affordable web design for small business owners who need a professional online presence without the agency price tag. Whether you&rsquo;re a contractor in Texas, a salon owner in Toronto, or a coach in Vancouver — we build websites that look great, load fast, and actually bring in customers.
            </p>
            <p className="text-white/40 text-sm leading-relaxed">
              Our fixed-price packages start at just $299 for a landing page and go up to $999 for a full SEO-optimised business website with professional copywriting. Every site is mobile-first, delivered in 3–5 days, and built to rank on Google from day one.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-black text-white mb-4 tracking-tight">
              Why Small Businesses Choose SwiftSite Studio
            </h3>
            <ul className="space-y-3 text-white/40 text-sm leading-relaxed">
              {[
                'Fixed pricing — no hourly rates, no scope creep invoices',
                'Delivered in 3–5 business days, not 6 weeks',
                '50% upfront, 50% on delivery — zero financial risk',
                'Every site is mobile-first and tested on all devices',
                'Basic SEO included in every package',
                'Serving small businesses across the US and Canada',
                'Satisfaction guarantee — we redo it free if you\'re not happy',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#10B981] mt-0.5 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-white/[0.05] grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              heading: 'Web Design for Contractors',
              body: 'Plumbers, HVAC technicians, electricians, and roofers — we build contractor websites that show up on Google and turn local searches into phone calls. Fast, affordable, and built to convert.',
            },
            {
              heading: 'Website Design for Salons & Spas',
              body: 'Stylish, mobile-friendly salon websites that showcase your services, enable online bookings, and reflect the quality of your brand. Delivered in days, priced for independent businesses.',
            },
            {
              heading: 'Small Business Websites for Coaches & Consultants',
              body: 'Authority-building websites for coaches, personal trainers, and consultants. High-converting layouts, professional copy, and SEO setup to help clients find you on Google.',
            },
          ].map((block) => (
            <div key={block.heading}>
              <h3 className="text-white font-bold text-sm mb-2">{block.heading}</h3>
              <p className="text-white/35 text-xs leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
