import HeroV2 from '@/components/home/HeroV2'
import Marquee from '@/components/home/Marquee'
import BentoFeatures from '@/components/home/BentoFeatures'
import PerformanceProof from '@/components/home/PerformanceProof'
import AISystemsSection from '@/components/ai/AISystemsSection'
import PricingPanels from '@/components/home/PricingPanels'
import FounderNote from '@/components/home/FounderNote'
import FAQ from '@/components/home/FAQ'
import CTASection from '@/components/home/CTASection'

// Consolidated homepage: one hero, one "why us", one proof section, one AI
// teaser (links out to /ai-systems), one pricing section, one founder/trust
// section, one FAQ, one final CTA. The deep content that used to stack here
// lives on its dedicated pages now — engine-room detail + integrations on
// /ai-systems, delivery timeline + comparison + add-ons + guarantees on
// /services, example builds on /portfolio, founding offer on /about.
export default function Home() {
  return (
    <main>
      <HeroV2 />
      <Marquee />
      <BentoFeatures />
      <PerformanceProof />
      <AISystemsSection />
      <PricingPanels />
      <FounderNote />
      <FAQ />
      <CTASection />
    </main>
  )
}
