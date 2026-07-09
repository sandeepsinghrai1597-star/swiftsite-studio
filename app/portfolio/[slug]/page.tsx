import { notFound } from 'next/navigation'
import { projects, getProject } from '@/lib/projects'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Clock, Package, MapPin, Star, Check } from 'lucide-react'
import BrowserMockup from '@/components/portfolio/BrowserMockup'
import WebsiteMockup from '@/components/portfolio/WebsiteMockup'
import CTABanner from '@/components/home/CTABanner'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: `${project.title} — Portfolio | SwiftSite Studio`,
    description: `See how SwiftSite Studio built a professional website for ${project.title} in ${project.location}. Delivered in ${project.delivery} using the ${project.package}.`,
    openGraph: {
      title: `${project.title} — Portfolio | SwiftSite Studio`,
      description: project.description,
      url: `https://swiftsitestudio.com/portfolio/${slug}`,
    },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <main className="pt-16">
      {/* Back link */}
      <div className="bg-[#F1F5F9] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/portfolio" className="flex items-center gap-2 text-[#64748B] hover:text-[#0A0F2C] text-sm font-medium transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="bg-[#0A0F2C] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 mb-4">
            <span className="bg-[#2563EB]/20 text-[#06B6D4] text-xs font-bold px-3 py-1 rounded-full">{project.type}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">{project.title}</h1>
          <div className="flex flex-wrap gap-6 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><MapPin size={14} />{project.location}</span>
            <span className="flex items-center gap-1.5"><Package size={14} />{project.package}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} />Delivered in {project.delivery}</span>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Mockup — takes more width */}
            <div className="lg:col-span-3">
              <p className="text-xs text-[#64748B] font-semibold uppercase tracking-widest mb-3">Website Preview</p>
              <BrowserMockup>
                <WebsiteMockup project={project} />
              </BrowserMockup>
            </div>

            {/* Project details */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <p className="text-xs text-[#2563EB] font-bold uppercase tracking-widest mb-2">The Brief</p>
                <h2 className="text-2xl font-bold text-[#0A0F2C] mb-3">{project.tagline}</h2>
                <p className="text-[#64748B] leading-relaxed">{project.description}</p>
              </div>

              {/* Results */}
              <div>
                <p className="text-xs text-[#2563EB] font-bold uppercase tracking-widest mb-4">Results</p>
                <div className="grid grid-cols-3 gap-3">
                  {project.results.map((r) => (
                    <div key={r.label} className="bg-[#F1F5F9] rounded-xl p-4 text-center">
                      <div className="text-2xl font-black text-[#0A0F2C]">{r.value}</div>
                      <div className="text-[#64748B] text-xs mt-1 leading-tight">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services built */}
              <div>
                <p className="text-xs text-[#2563EB] font-bold uppercase tracking-widest mb-3">What Was Built</p>
                <ul className="space-y-2">
                  {[
                    'Fully responsive design',
                    'Mobile-first layout',
                    'Contact / quote request form',
                    'Google Maps integration',
                    'Service pages with SEO copy',
                    'Fast load time (under 2s)',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#0A0F2C]">
                      <Check size={15} className="text-[#10B981] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Testimonial */}
              <div className="bg-[#0A0F2C] rounded-2xl p-6">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#FBBF24" className="text-[#FBBF24]" />
                  ))}
                </div>
                <p className="text-white/80 italic text-sm leading-relaxed mb-4">"{project.testimonial.quote}"</p>
                <div>
                  <p className="text-white font-bold text-sm">{project.testimonial.name}</p>
                  <p className="text-white/50 text-xs">{project.testimonial.role}</p>
                </div>
              </div>

              <Link
                href="/contact"
                className="block text-center bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-6 py-4 rounded-xl font-bold transition-all hover:scale-[1.02]"
              >
                Get a Similar Website →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other projects */}
      <section className="py-16 bg-[#F1F5F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0A0F2C] mb-8">More Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {projects.filter((p) => p.slug !== slug).slice(0, 3).map((p) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                className="bg-white rounded-xl border border-gray-100 p-5 hover:border-[#2563EB]/40 hover:shadow-md transition-all group"
              >
                {/* Mini mockup preview */}
                <div className="rounded-lg overflow-hidden mb-4 h-28" style={{ background: p.colors.bg }}>
                  <div style={{ background: p.colors.nav, padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f87171' }} />
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fbbf24' }} />
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                  </div>
                  <div style={{ padding: '10px 12px' }}>
                    <div style={{ height: '8px', width: '60%', background: p.colors.accent, borderRadius: '4px', marginBottom: '6px', opacity: 0.9 }} />
                    <div style={{ height: '6px', width: '80%', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', marginBottom: '4px' }} />
                    <div style={{ height: '6px', width: '65%', background: 'rgba(255,255,255,0.15)', borderRadius: '4px' }} />
                  </div>
                </div>
                <p className="text-[#2563EB] text-xs font-bold uppercase tracking-widest mb-1">{p.type}</p>
                <p className="font-bold text-[#0A0F2C] group-hover:text-[#2563EB] transition-colors">{p.title}</p>
                <p className="text-[#64748B] text-xs">{p.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  )
}
