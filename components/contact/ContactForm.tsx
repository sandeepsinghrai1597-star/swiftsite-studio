'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

type FormData = {
  name: string
  email: string
  phone?: string
  business: string
  industry: string
  package: string
  message: string
  source: string
}

const inputClass = `w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25
  bg-white/[0.04] border border-white/[0.08]
  focus:outline-none focus:border-[#2563EB]/60 focus:ring-2 focus:ring-[#2563EB]/15
  transition-all`

const labelClass = 'block text-sm font-semibold text-white/60 mb-2'

export default function ContactForm() {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>()
  const selectedPkg = watch('package')

  const onSubmit = async (data: FormData) => {
    setSubmitError(null)
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const { error } = await res.json()
      setSubmitError(error || 'Something went wrong. Please try again.')
      return
    }
    router.push('/thank-you')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input {...register('name', { required: 'Name is required' })} className={inputClass} placeholder="John Smith" />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
            type="email"
            className={inputClass}
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Phone (optional)</label>
          <input {...register('phone')} type="tel" className={inputClass} placeholder="+1 (555) 000-0000" />
        </div>
        <div>
          <label className={labelClass}>Business Name *</label>
          <input {...register('business', { required: 'Business name is required' })} className={inputClass} placeholder="My Business LLC" />
          {errors.business && <p className="text-red-400 text-xs mt-1">{errors.business.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Business Type / Industry</label>
        <select
          {...register('industry')}
          className={`${inputClass} appearance-none`}
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff40' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
        >
          <option value="" className="bg-[#0d1117] text-white/60">Select your industry</option>
          {['Restaurant', 'Contractor', 'Salon', 'Coach', 'Real Estate', 'Other'].map(o => (
            <option key={o} className="bg-[#0d1117] text-white">{o}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Which package interests you?</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Starter', price: '$299' },
            { label: 'Business', price: '$599' },
            { label: 'Premium', price: '$999' },
            { label: 'Not sure yet', price: '' },
          ].map((pkg) => {
            const val = pkg.price ? `${pkg.label} — ${pkg.price}` : pkg.label
            const isSelected = selectedPkg === val
            return (
              <label
                key={val}
                className={`flex items-center gap-3 cursor-pointer rounded-xl border px-4 py-3 transition-all ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#2563EB]/10'
                    : 'border-white/[0.08] bg-white/[0.03] hover:border-white/20'
                }`}
              >
                <input type="radio" {...register('package')} value={val} className="hidden" />
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${isSelected ? 'border-[#2563EB]' : 'border-white/20'}`}>
                  {isSelected && <div className="w-2 h-2 rounded-full bg-[#2563EB]" />}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{pkg.label}</p>
                  {pkg.price && <p className="text-white/35 text-xs">{pkg.price}</p>}
                </div>
              </label>
            )
          })}
        </div>
      </div>

      <div>
        <label className={labelClass}>Tell us about your business *</label>
        <textarea
          {...register('message', { required: 'Please tell us about your project' })}
          rows={4}
          className={`${inputClass} resize-none`}
          placeholder="What does your business do? What pages do you need? Any specific features?"
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <div>
        <label className={labelClass}>How did you hear about us?</label>
        <select
          {...register('source')}
          className={`${inputClass} appearance-none`}
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff40' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
        >
          <option value="" className="bg-[#0d1117] text-white/60">Select an option</option>
          {['Google', 'LinkedIn', 'Fiverr', 'Instagram', 'Referral', 'Other'].map(o => (
            <option key={o} className="bg-[#0d1117] text-white">{o}</option>
          ))}
        </select>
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
        {isSubmitting ? 'Sending...' : 'Send My Project Details →'}
      </button>
      <p className="text-xs text-white/25 text-center">
        🔒 100% secure. No spam. We reply within 24 hours.
      </p>
    </form>
  )
}
