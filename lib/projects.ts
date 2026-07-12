export type Project = {
  slug: string
  type: string
  title: string
  location: string
  package: string
  delivery: string
  tagline: string
  description: string
  colors: { bg: string; accent: string; text: string; nav: string }
  services: string[]
}

// CONCEPT BUILDS — these are original demonstration designs, not past clients.
// They exist to show design range across industries. No fabricated testimonials
// or outcome numbers are attached to them. Business names are illustrative.
export const projects: Project[] = [
  {
    slug: 'profix-plumbing',
    type: 'Contractors',
    title: 'ProFix Plumbing',
    location: 'Concept · Contractors',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: 'Fast, Reliable Plumbing You Can Trust',
    description: 'A concept build for a local plumbing company: a professional, trust-first site designed to compete with larger competitors and turn Google searches into phone calls — clear services, emergency CTA, and a quote form above the fold.',
    colors: { bg: '#0F172A', accent: '#2563EB', text: '#ffffff', nav: '#1e293b' },
    services: ['Drain Cleaning', 'Pipe Repair', 'Water Heaters', 'Emergency Service'],
  },
  {
    slug: 'luxe-hair-studio',
    type: 'Salons',
    title: 'Luxe Hair Studio',
    location: 'Concept · Salons',
    package: 'Starter Landing Page — $299',
    delivery: '3 days',
    tagline: 'Where Beauty Meets Precision',
    description: 'A concept build for a hair salon: a stylish landing page designed to convert an active Instagram following into booked appointments, with a booking CTA, service menu, and a gallery-forward layout.',
    colors: { bg: '#1a0a2e', accent: '#c084fc', text: '#ffffff', nav: '#2d1555' },
    services: ['Cuts & Styling', 'Color & Highlights', 'Keratin Treatment', 'Bridal Hair'],
  },
  {
    slug: 'casa-bella-dining',
    type: 'Restaurants',
    title: 'Casa Bella Dining',
    location: 'Concept · Restaurants',
    package: 'Business Website — $599',
    delivery: '5 days',
    tagline: 'Authentic Italian. Ocean Views. Unforgettable.',
    description: 'A concept build for a restaurant: a warm, appetite-first site designed to showcase the menu and ambiance and drive online reservations, with a sticky "Book a table" CTA and a mobile-first menu.',
    colors: { bg: '#1c0a00', accent: '#f97316', text: '#ffffff', nav: '#2d1200' },
    services: ['Dine-In', 'Private Events', 'Takeout', 'Catering'],
  },
  {
    slug: 'peak-performance-coaching',
    type: 'Coaches',
    title: 'Peak Performance Coaching',
    location: 'Concept · Coaches',
    package: 'Premium Package — $999',
    delivery: '3 days',
    tagline: 'Unlock Your Potential. Transform Your Life.',
    description: 'A concept build for a coach: a high-converting landing page designed to sell a 1-on-1 program, with authority-building copy, a clear offer, and a discovery-call booking flow.',
    colors: { bg: '#0a1628', accent: '#10b981', text: '#ffffff', nav: '#0f2040' },
    services: ['1-on-1 Coaching', 'Group Programs', 'Nutrition Plans', 'Online Training'],
  },
  {
    slug: 'metro-realty-group',
    type: 'Real Estate',
    title: 'Metro Realty Group',
    location: 'Concept · Real Estate',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: 'Your Home. Your Investment. Our Expertise.',
    description: 'A concept build for a real estate agency: a professional site designed to capture leads from Google and showcase listings, with a prominent enquiry form and an agent-credibility layout.',
    colors: { bg: '#0c1821', accent: '#d4af37', text: '#ffffff', nav: '#152232' },
    services: ['Residential', 'Commercial', 'Condos', 'Investment Properties'],
  },
  {
    slug: 'summit-hvac-services',
    type: 'Contractors',
    title: 'Summit HVAC Services',
    location: 'Concept · Contractors',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: '24/7 HVAC Service. Licensed & Insured.',
    description: 'A concept build for an HVAC company: a trust-first site designed to make homeowners call fast — licensing badges, an emergency-service page, and a click-to-call header built for mobile.',
    colors: { bg: '#0a1f0a', accent: '#22c55e', text: '#ffffff', nav: '#0f2e0f' },
    services: ['AC Installation', 'Furnace Repair', 'Emergency Service', 'Maintenance Plans'],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
