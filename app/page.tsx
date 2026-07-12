import HeroV2 from '@/components/home/HeroV2'
import Marquee from '@/components/home/Marquee'
import BentoFeatures from '@/components/home/BentoFeatures'
import PerformanceProof from '@/components/home/PerformanceProof'
import AISystemsSection from '@/components/ai/AISystemsSection'
import FrontDeskEngine from '@/components/home/FrontDeskEngine'
import IntegrationsWall from '@/components/home/IntegrationsWall'
import CaseStudies from '@/components/home/CaseStudies'
import PortfolioPreview from '@/components/home/PortfolioPreview'
import DeliveryTimeline from '@/components/home/DeliveryTimeline'
import PricingPanels from '@/components/home/PricingPanels'
import ComparisonTable from '@/components/home/ComparisonTable'
import AddonsMatrix from '@/components/home/AddonsMatrix'
import GuaranteeTrust from '@/components/home/GuaranteeTrust'
import FoundingOffer from '@/components/home/FoundingOffer'
import FounderNote from '@/components/home/FounderNote'
import FAQ from '@/components/home/FAQ'
import CTASection from '@/components/home/CTASection'
import SeoSection from '@/components/home/SeoSection'

export default function Home() {
  return (
    <main>
      <HeroV2 />
      <Marquee />
      <BentoFeatures />
      <PerformanceProof />
      <AISystemsSection />
      <FrontDeskEngine />
      <IntegrationsWall />
      <CaseStudies />
      <PortfolioPreview />
      <DeliveryTimeline />
      <PricingPanels />
      <ComparisonTable />
      <AddonsMatrix />
      <GuaranteeTrust />
      <FoundingOffer />
      <FounderNote />
      <FAQ />
      <SeoSection />
      <CTASection />
    </main>
  )
}
