import HeroV2 from '@/components/home/HeroV2'
import Marquee from '@/components/home/Marquee'
import BentoFeatures from '@/components/home/BentoFeatures'
import AISystemsSection from '@/components/ai/AISystemsSection'
import PricingPanels from '@/components/home/PricingPanels'
import ComparisonTable from '@/components/home/ComparisonTable'
import AddonsMatrix from '@/components/home/AddonsMatrix'
import PortfolioPreview from '@/components/home/PortfolioPreview'
import Testimonials from '@/components/home/Testimonials'
import FAQ from '@/components/home/FAQ'
import CTASection from '@/components/home/CTASection'
import SeoSection from '@/components/home/SeoSection'

export default function Home() {
  return (
    <main>
      <HeroV2 />
      <Marquee />
      <BentoFeatures />
      <AISystemsSection />
      <PortfolioPreview />
      <PricingPanels />
      <ComparisonTable />
      <AddonsMatrix />
      <Testimonials />
      <FAQ />
      <SeoSection />
      <CTASection />
    </main>
  )
}
