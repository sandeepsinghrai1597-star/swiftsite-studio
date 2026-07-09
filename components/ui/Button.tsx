import Link from 'next/link'

type Variant = 'primary' | 'secondary' | 'outline'

interface ButtonProps {
  variant?: Variant
  href?: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit'
}

const styles: Record<Variant, string> = {
  primary: 'bg-[#2563EB] hover:bg-[#1d4ed8] text-white',
  secondary: 'bg-white hover:bg-gray-100 text-[#0A0F2C]',
  outline: 'border-2 border-white text-white hover:bg-white hover:text-[#0A0F2C]',
}

export default function Button({ variant = 'primary', href, onClick, children, className = '', type = 'button' }: ButtonProps) {
  const base = `inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-base transition-all hover:scale-[1.03] min-h-[44px] ${styles[variant]} ${className}`

  if (href) {
    return <Link href={href} className={base}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  )
}
