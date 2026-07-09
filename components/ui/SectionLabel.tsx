export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#2563EB] font-[family-name:var(--font-dm)] mb-3">
      {children}
    </span>
  )
}
