'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

// Pure client-side arithmetic — nothing is sent or stored anywhere.
const MONTHLY_COST = 199
const WEEKS_PER_MONTH = 4.33

const fmt = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

function Field({
  id, label, suffix, value, min, max, step, onChange,
}: {
  id: string; label: string; suffix: string; value: number
  min: number; max: number; step: number; onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label htmlFor={id} className="text-sm font-semibold text-white/60">{label}</label>
        <span className="text-white font-black text-lg tabular-nums">
          {suffix === '$' ? fmt(value) : `${value}${suffix}`}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#06B6D4] cursor-pointer"
      />
    </div>
  )
}

export default function MissedRevenueCalculator() {
  const [callsPerWeek, setCallsPerWeek] = useState(30)
  const [missedPct, setMissedPct] = useState(25)
  const [jobValue, setJobValue] = useState(300)

  const missedPerMonth = callsPerWeek * (missedPct / 100) * WEEKS_PER_MONTH
  const atStake = missedPerMonth * jobValue
  const delta = atStake - MONTHLY_COST

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/[0.07] bg-[#0d1117] overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Inputs */}
        <div className="p-7 sm:p-8 space-y-7">
          <div>
            <p className="text-[#06B6D4] text-xs font-bold uppercase tracking-[0.2em] mb-2">Missed-revenue calculator</p>
            <h3 className="text-white font-black text-2xl tracking-tight">What do missed calls cost you?</h3>
          </div>
          <Field id="calc-calls" label="Calls per week" suffix="" value={callsPerWeek} min={5} max={200} step={5} onChange={setCallsPerWeek} />
          <Field id="calc-missed" label="Calls you miss" suffix="%" value={missedPct} min={5} max={80} step={5} onChange={setMissedPct} />
          <Field id="calc-value" label="Average job value" suffix="$" value={jobValue} min={50} max={5000} step={50} onChange={setJobValue} />
        </div>

        {/* Output */}
        <div className="p-7 sm:p-8 bg-[#0d1424] border-t md:border-t-0 md:border-l border-white/[0.06] flex flex-col justify-center" aria-live="polite">
          <p className="text-white/40 text-sm mb-1">Revenue at stake from missed calls</p>
          <p className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-5 tabular-nums">
            {fmt(atStake)}<span className="text-white/30 text-lg font-bold"> /mo</span>
          </p>

          <div className="space-y-2.5 text-sm border-t border-white/[0.06] pt-5">
            <div className="flex justify-between text-white/50">
              <span>Missed calls each month</span>
              <span className="tabular-nums">≈ {Math.round(missedPerMonth)}</span>
            </div>
            <div className="flex justify-between text-white/50">
              <span>AI receptionist, flat</span>
              <span className="tabular-nums">{fmt(MONTHLY_COST)} /mo</span>
            </div>
            <div className="flex justify-between font-black text-base pt-2 border-t border-white/[0.06]" style={{ color: delta > 0 ? '#10B981' : '#F59E0B' }}>
              <span>{delta > 0 ? 'On the table every month' : 'Difference'}</span>
              <span className="tabular-nums">{fmt(Math.abs(delta))}</span>
            </div>
          </div>

          <p className="text-white/25 text-xs leading-relaxed mt-5">
            Assumes a missed caller books elsewhere — most don&apos;t leave a voicemail, they call the next
            business on Google. Your close rate will vary; even rescuing one job a month usually covers the cost.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
