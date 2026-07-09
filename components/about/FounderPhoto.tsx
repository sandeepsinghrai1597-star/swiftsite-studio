'use client'
import { useState } from 'react'
import Image from 'next/image'

export default function FounderPhoto() {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div className="w-full h-full bg-[#2563EB]/20 flex items-center justify-center text-3xl font-black text-[#2563EB]">
        S
      </div>
    )
  }

  return (
    <Image
      src="/founder.jpg"
      alt="Sandeep R. — Founder of SwiftSite Studio"
      width={112}
      height={112}
      className="object-cover w-full h-full"
      onError={() => setError(true)}
    />
  )
}
