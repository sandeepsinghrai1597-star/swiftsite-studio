'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Link from 'next/link'

type AuditData = {
  business: string
  url: string
  bottleneck: string
  email: string
  phone?: string
}

const inputClass = `w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25
  bg-white/[0.04] border border-white/[0.08]
  focus:outline-none focus:border-[#2563EB]/60 focus:ring-2 focus:ring-[#2563EB]/15
  transition-all`

const labelClass = 'block text-sm font-semibold text-white/60 mb-2'

const BOTTLENECKS = [
  'Missed phone calls',
  'Slow replies to leads',
  'No online booking',
  'Not showing up on Google or AI search',
  'Not enough Google reviews',
  'Too much admin, not enough hours',
  'Other',
]

// Feeds the existing contact pipeline (/api/contact) — same inbox, tagged
// with its own source so audit requests are easy to spot.
export default function AuditForm() {
  const [done, setDone] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AuditData>()

  const onSubmit = async (data: AuditData) => {
    setSubmitError(null)
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.business,
        email: data.email,
        phone: data.phone,
        business: data.business,
        message: `AI-readiness mini-audit request\nWebsite: ${data.url}\nBiggest bottleneck: ${data.bottleneck}`,
        source: 'ai-readiness-audit',
      }),
    })
    if (!res.ok) {
      setSubmitError('Something went wrong. Please try again — or email me directly.')
      return
    }
    setDone(true)
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/5 p-8 text-center" role="status">
        <div className="text-3xl mb-3" aria-hidden>✅</div>
        <h3 className="text-white font-black text-xl mb-2">Audit request received</h3>
        <p className="text-white/50 text-sm leading-relaxed max-w-md mx-auto">
          Your free 5-point AI-readiness audit will be in your inbox within 24 hours — where you&apos;re
          losing leads, and the quickest fix for each.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="audit-business" className={labelClass}>Business Name *</label>
          <input id="audit-business" {...register('business', { required: 'Business name is required' })} className={inputClass} placeholder="My Business LLC" />
          {errors.business && <p className="text-red-400 text-xs mt-1">{errors.business.message}</p>}
        </div>
        <div>
          <label htmlFor="audit-url" className={labelClass}>Website URL *</label>
          <input id="audit-url" {...register('url', { required: 'Website URL is required' })} className={inputClass} placeholder="mybusiness.com" />
          {errors.url && <p className="text-red-400 text-xs mt-1">{errors.url.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="audit-bottleneck" className={labelClass}>Your biggest bottleneck *</label>
        <select
          id="audit-bottleneck"
          {...register('bottleneck', { required: 'Please pick your biggest bottleneck' })}
          className={`${inputClass} appearance-none`}
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff40' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
        >
          <option value="" className="bg-[#0d1117] text-white/60">Select the one that hurts most</option>
          {BOTTLENECKS.map((o) => (
            <option key={o} className="bg-[#0d1117] text-white">{o}</option>
          ))}
        </select>
        {errors.bottleneck && <p className="text-red-400 text-xs mt-1">{errors.bottleneck.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="audit-email" className={labelClass}>Email Address *</label>
          <input
            id="audit-email"
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
            type="email"
            className={inputClass}
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="audit-phone" className={labelClass}>Phone (optional)</label>
          <input id="audit-phone" {...register('phone')} type="tel" className={inputClass} placeholder="+1 (555) 000-0000" />
        </div>
      </div>

      {submitError && (
        <p className="text-red-400 text-sm text-center bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white py-4 rounded-xl font-bold text-base transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] disabled:opacity-50 disabled:cursor-not-allowed min-h-[52px]"
      >
        {isSubmitting ? 'Sending…' : 'Get My Free 5-Point Audit →'}
      </button>
      <p className="text-xs text-white/25 text-center">
        Free, no strings — a 5-point snapshot in 24 hours. Want the deep dive? The full{' '}
        <Link href="/services" className="text-[#2563EB] hover:underline">SEO Audit ($149)</Link> goes page-by-page.
      </p>
    </form>
  )
}
