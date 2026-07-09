export type Project = {
  slug: string
  type: string
  title: string
  location: string
  package: string
  delivery: string
  tagline: string
  description: string
  results: { label: string; value: string }[]
  testimonial: { quote: string; name: string; role: string }
  colors: { bg: string; accent: string; text: string; nav: string }
  services: string[]
}

export const projects: Project[] = [
  {
    slug: 'profix-plumbing',
    type: 'Contractors',
    title: 'ProFix Plumbing',
    location: 'Houston, TX',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: 'Fast, Reliable Plumbing You Can Trust',
    description: 'ProFix needed a professional online presence to compete with larger local plumbing companies. They had no website and were losing leads to competitors who showed up on Google.',
    results: [
      { label: 'Google calls in first month', value: '23+' },
      { label: 'Avg. page load time', value: '1.2s' },
      { label: 'Days to deliver', value: '4' },
    ],
    testimonial: {
      quote: 'SwiftSite built our site in 4 days. We started getting calls from Google within the first week. Best investment we made.',
      name: 'Mike R.',
      role: 'Owner, ProFix Plumbing',
    },
    colors: { bg: '#0F172A', accent: '#2563EB', text: '#ffffff', nav: '#1e293b' },
    services: ['Drain Cleaning', 'Pipe Repair', 'Water Heaters', 'Emergency Service'],
  },
  {
    slug: 'luxe-hair-studio',
    type: 'Salons',
    title: 'Luxe Hair Studio',
    location: 'Toronto, ON',
    package: 'Starter Landing Page — $299',
    delivery: '3 days',
    tagline: 'Where Beauty Meets Precision',
    description: 'Luxe Hair Studio wanted a stylish landing page to book more appointments online. Their Instagram was thriving but they had nowhere to send people for bookings.',
    results: [
      { label: 'Online bookings in month 1', value: '41' },
      { label: 'Bounce rate', value: '28%' },
      { label: 'Days to deliver', value: '3' },
    ],
    testimonial: {
      quote: "I had no idea a website could look this good for under $300. My clients actually comment on it now.",
      name: 'Sarah L.',
      role: 'Owner, Luxe Hair Studio',
    },
    colors: { bg: '#1a0a2e', accent: '#c084fc', text: '#ffffff', nav: '#2d1555' },
    services: ['Cuts & Styling', 'Color & Highlights', 'Keratin Treatment', 'Bridal Hair'],
  },
  {
    slug: 'casa-bella-dining',
    type: 'Restaurants',
    title: 'Casa Bella Dining',
    location: 'Miami, FL',
    package: 'Business Website — $599',
    delivery: '5 days',
    tagline: 'Authentic Italian. Ocean Views. Unforgettable.',
    description: "Casa Bella's outdated website was hurting their reservation numbers. They needed a modern site that showcased their menu, ambiance, and allowed easy reservations.",
    results: [
      { label: 'Reservation increase', value: '+67%' },
      { label: 'Menu page visits/mo', value: '2,400+' },
      { label: 'Days to deliver', value: '5' },
    ],
    testimonial: {
      quote: 'Our reservations jumped immediately. The site looks exactly like our restaurant — warm, beautiful, and welcoming.',
      name: 'Marco D.',
      role: 'Owner, Casa Bella Dining',
    },
    colors: { bg: '#1c0a00', accent: '#f97316', text: '#ffffff', nav: '#2d1200' },
    services: ['Dine-In', 'Private Events', 'Takeout', 'Catering'],
  },
  {
    slug: 'peak-performance-coaching',
    type: 'Coaches',
    title: 'Peak Performance Coaching',
    location: 'Los Angeles, CA',
    package: 'Premium Package — $999',
    delivery: '3 days',
    tagline: 'Unlock Your Potential. Transform Your Life.',
    description: 'James needed a high-converting landing page to sell his 1-on-1 coaching program. The Premium package included copywriting that positioned him as an authority in the fitness space.',
    results: [
      { label: 'Discovery call bookings/mo', value: '18' },
      { label: 'Google ranking (local)', value: 'Top 3' },
      { label: 'Days to deliver', value: '3' },
    ],
    testimonial: {
      quote: 'The copy they wrote for me is better than anything I could have written myself. Clients quote it back to me on calls.',
      name: 'James T.',
      role: 'Founder, Peak Performance Coaching',
    },
    colors: { bg: '#0a1628', accent: '#10b981', text: '#ffffff', nav: '#0f2040' },
    services: ['1-on-1 Coaching', 'Group Programs', 'Nutrition Plans', 'Online Training'],
  },
  {
    slug: 'metro-realty-group',
    type: 'Real Estate',
    title: 'Metro Realty Group',
    location: 'Vancouver, BC',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: 'Your Home. Your Investment. Our Expertise.',
    description: 'Metro Realty needed a professional site to stand out in Vancouver\'s competitive real estate market. They wanted to capture leads from Google and showcase their listings.',
    results: [
      { label: 'Lead form submissions/mo', value: '31' },
      { label: 'Avg. time on site', value: '3m 42s' },
      { label: 'Days to deliver', value: '4' },
    ],
    testimonial: {
      quote: "We went from zero web presence to getting consistent leads. The site looks like a million-dollar agency built it.",
      name: 'Linda C.',
      role: 'Principal Agent, Metro Realty',
    },
    colors: { bg: '#0c1821', accent: '#d4af37', text: '#ffffff', nav: '#152232' },
    services: ['Residential', 'Commercial', 'Condos', 'Investment Properties'],
  },
  {
    slug: 'summit-hvac-services',
    type: 'Contractors',
    title: 'Summit HVAC Services',
    location: 'Austin, TX',
    package: 'Business Website — $599',
    delivery: '4 days',
    tagline: '24/7 HVAC Service. Licensed & Insured.',
    description: "Summit HVAC was relying entirely on word-of-mouth. They needed a website that built trust fast and made it easy for homeowners to call — especially for emergency repairs.",
    results: [
      { label: 'Emergency calls from web', value: '19/mo' },
      { label: 'Google Business reviews', value: '+44' },
      { label: 'Days to deliver', value: '4' },
    ],
    testimonial: {
      quote: 'The phone started ringing within days of the site going live. The emergency service page alone paid for the website.',
      name: 'Dave K.',
      role: 'Owner, Summit HVAC',
    },
    colors: { bg: '#0a1f0a', accent: '#22c55e', text: '#ffffff', nav: '#0f2e0f' },
    services: ['AC Installation', 'Furnace Repair', 'Emergency Service', 'Maintenance Plans'],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
