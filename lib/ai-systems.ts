// Shared data for the AI Systems layer: /ai-systems, its service pages,
// and the /for/[industry] pages. Copy lives here so hub cards, footer
// links, and JSON-LD schema all stay in sync.

// TODO_PAYPAL_LINK: the owner must replace every use of this placeholder
// with a real PayPal payment URL before these offers go live.
export const TODO_PAYPAL_LINK = 'TODO_PAYPAL_LINK'

// Voice-agent demo line. Set NEXT_PUBLIC_DEMO_PHONE to the real number once the
// voice agent is deployed; until then the placeholder shows as "coming soon".
export const DEMO_PHONE_PLACEHOLDER = process.env.NEXT_PUBLIC_DEMO_PHONE || '+1 (555) 012-3456'
export const DEMO_PHONE_IS_LIVE = Boolean(process.env.NEXT_PUBLIC_DEMO_PHONE)

export const AI_POSITIONING = {
  tagline:
    'Agencies charge $3,000/month for this. Software makes you do it yourself. I build it for you — fixed price, live in days.',
  short: 'Done-for-you AI systems at fixed small-business prices.',
}

export type AIService = {
  slug: string
  href: string
  name: string
  shortName: string
  icon: string
  accent: string
  bg: string
  outcome: string          // outcome-first one-liner for cards
  explainer: string        // plain-English "what is this" clause
  setup: string
  monthly: string
  deposit: string          // shown on the deposit button (placeholder link)
  features: string[]
}

export const AI_SERVICES: AIService[] = [
  {
    slug: 'chat-agent',
    href: '/ai-systems/chat-agent',
    name: 'AI Chat Agent',
    shortName: 'Chat Agent',
    icon: '💬',
    accent: '#2563EB',
    bg: 'from-[#2563EB]/10 to-transparent',
    outcome: 'Captures leads and books appointments on your website 24/7 — even at 2am.',
    explainer:
      'a chat window on your site that answers like a trained employee, because it learns from your own pages, prices, and FAQs',
    setup: 'from $400 setup',
    monthly: 'from $99/mo care plan',
    deposit: '$200',
    features: [
      'Trained on your own content — services, prices, FAQs',
      'Answers questions & captures leads around the clock',
      'Books appointments straight into your calendar',
      'Hands off to you by rules you approve',
      'Instant lead alerts on WhatsApp, SMS, or email',
      'Monthly retraining as your business changes',
    ],
  },
  {
    slug: 'voice-receptionist',
    href: '/ai-systems/voice-receptionist',
    name: 'AI Voice Receptionist',
    shortName: 'Voice Receptionist',
    icon: '📞',
    accent: '#06B6D4',
    bg: 'from-[#06B6D4]/10 to-transparent',
    outcome: 'Answers every call, qualifies the caller, and books the job — so nothing goes to voicemail.',
    explainer:
      'an AI receptionist — software that answers your phone like a trained employee, 24 hours a day',
    setup: 'from $500 setup',
    monthly: 'from $199/mo flat',
    deposit: '$250',
    features: [
      'Answers 24/7 — nights, weekends, mid-job',
      'Qualifies leads and answers your FAQs',
      'Books directly into your calendar',
      'SMS confirmations to the caller',
      'Texts you a summary after every call',
      'Filters spam and robocalls automatically',
    ],
  },
  {
    slug: 'lead-automation',
    href: '/ai-systems/lead-automation',
    name: 'Lead Rescue Automation',
    shortName: 'Lead Rescue',
    icon: '⚡',
    accent: '#10B981',
    bg: 'from-[#10B981]/10 to-transparent',
    outcome: 'Texts back every missed call in 30 seconds and follows up on every lead — automatically.',
    explainer:
      'a set of automations — small programs that react instantly when a lead calls, texts, or fills a form',
    setup: 'from $300 setup',
    monthly: 'from $79/mo care',
    deposit: '$150',
    features: [
      'Missed-call text-back within 30 seconds',
      'Instant reply to every form fill',
      'Automated Google review requests after each job',
      'Appointment reminders that cut no-shows',
      'One unified lead inbox — no app juggling',
      'Monthly lead report in a Google Sheet you own',
    ],
  },
]

export const GEO_ADDON = {
  name: 'AI Search Visibility (GEO)',
  hook: 'Is your business visible to AI?',
  price: '$199 one-time, on any package',
  description:
    'When customers ask ChatGPT, Perplexity, or Google AI for the "best plumber near me," those tools recommend businesses whose sites they can actually read. GEO — generative engine optimisation — structures your site (schema markup, FAQs, entity-rich content) so AI assistants recommend you, not the competitor down the street.',
}

export const GROWTH_BUNDLE = {
  name: 'The Growth System',
  price: 'From $1,499 setup + $299/mo all-in',
  setup: '$1,499',
  monthly: '$299/mo',
  deposit: '$749.50',
  tagline: 'One provider. One fixed price. Everything talks to everything.',
  includes: [
    'Professional website (or upgrade of your current one)',
    'AI Chat Agent trained on your business',
    'AI Voice Receptionist answering every call',
    'Lead Rescue automation on every channel',
    'All connected: one calendar, one lead inbox, one monthly report',
    'You approve every script — a human (you) is always one tap away',
  ],
}

export type IndustryPage = {
  slug: string
  label: string           // "Dentists"
  business: string        // "dental practice"
  headline: string
  pain: string
  accent: string
  heroImage: string       // /ai-systems/... in public/
  heroImageAlt: string
  system: { title: string; body: string }[]  // Growth System mapped to their workflow
  scenario: { title: string; body: string }
  faqs: { q: string; a: string }[]
}

export const INDUSTRIES: IndustryPage[] = [
  {
    slug: 'dentists',
    label: 'Dentists',
    business: 'dental practice',
    accent: '#06B6D4',
    heroImage: '/ai-systems/industry-dentists.jpg',
    heroImageAlt: 'Modern dental practice reception',
    headline: 'Your front desk closes at 5. Toothaches don’t.',
    pain:
      'A patient with a cracked tooth at 9pm calls the first practice that answers — and it’s usually not the one whose phone went to voicemail. Front desks are also the most interrupted job in the building: every call answered mid-checkout is a patient kept waiting at the counter.',
    system: [
      { title: 'Voice receptionist answers after hours', body: 'Every evening and weekend call is answered, triaged (emergency vs. routine), and booked into your practice calendar — with an SMS confirmation to the patient.' },
      { title: 'Chat agent handles the routine questions', body: 'Insurance accepted, whitening prices, new-patient paperwork — answered instantly from your own fee schedule and FAQs, with the lead captured every time.' },
      { title: 'Lead rescue fills the recall gaps', body: 'Missed calls get a text back in 30 seconds. Completed appointments trigger a Google review request. Reminders cut the no-shows that cost you chair time.' },
    ],
    scenario: {
      title: 'Tuesday, 9:40pm',
      body: 'A patient chips a molar at dinner. She searches "emergency dentist near me," calls your practice, and instead of voicemail gets a calm voice that confirms you handle emergencies, books her into tomorrow’s 8:00am slot, and texts her the confirmation. You see the call summary with your morning coffee. Total staff time spent: zero.',
    },
    faqs: [
      { q: 'Can the AI tell a real emergency from a routine call?', a: 'Yes — you approve the triage script. Genuine emergencies can be flagged for an immediate text to you or forwarded to your on-call number; routine calls get booked normally.' },
      { q: 'Will it know our insurance and fee information?', a: 'It’s trained on the exact list you provide and answers only from that. Anything outside it, it takes a message instead of guessing.' },
      { q: 'Does it integrate with our practice calendar?', a: 'It books into the calendar you already use (Google Calendar, Calendly, or most booking tools). You set which slots are open to online booking.' },
      { q: 'What does this cost compared to an answering service?', a: 'Medical answering services typically bill per call or per minute. This is a flat monthly price — from $199/mo for the voice receptionist — no matter how busy your phones get.' },
    ],
  },
  {
    slug: 'contractors',
    label: 'Contractors',
    business: 'contracting business',
    accent: '#F59E0B',
    heroImage: '/ai-systems/industry-contractors.jpg',
    heroImageAlt: 'Contractor working on a job site',
    headline: 'You can’t answer the phone from the top of a ladder.',
    pain:
      'Every call you miss while your hands are full is a job that goes to the next contractor on Google. Homeowners rarely leave voicemails — they just keep calling down the list until someone picks up.',
    system: [
      { title: 'Missed-call text-back saves the job', body: 'The second you miss a call, the homeowner gets a text: "Sorry I missed you — I’m on a job. What do you need?" You reply between tasks; the lead never reaches your competitor.' },
      { title: 'Voice receptionist quotes and books', body: 'It answers, asks the questions you’d ask (What’s the issue? Where? How urgent?), gives your standard call-out info, and books the estimate into your calendar.' },
      { title: 'Review requests build your Google profile', body: 'After each completed job, the customer automatically gets a review request. More reviews means ranking higher on Google Maps, which means more calls.' },
    ],
    scenario: {
      title: 'Wednesday, 2:15pm',
      body: 'You’re elbow-deep in a water heater install when a homeowner with a burst pipe calls. The AI answers, confirms you handle emergency plumbing, collects the address and photos by text, and books you for 5pm. Your phone buzzes once with the summary. The job is yours before you’ve dried your hands.',
    },
    faqs: [
      { q: 'What happens when I’m on a job and a call comes in?', a: 'Either the AI receptionist answers it live, or — if you prefer to keep your current setup — the missed-call text-back kicks in within 30 seconds. Most contractors run both.' },
      { q: 'Can it give quotes?', a: 'It shares the standard pricing you approve (call-out fees, typical ranges) and books an estimate for anything beyond that. It never invents a number.' },
      { q: 'I already pay for a lead service. How is this different?', a: 'Lead services sell you shared leads you race other contractors to call. This system captures the people already calling you — leads you’ve paid for with your reputation, not per-lead fees.' },
      { q: 'How fast can this be live?', a: 'The lead-rescue automations typically go live within days; the full system, including the voice receptionist tested with real call scripts, usually within a week.' },
    ],
  },
  {
    slug: 'salons',
    label: 'Salons & Spas',
    business: 'salon',
    accent: '#8B5CF6',
    heroImage: '/ai-systems/industry-salons.jpg',
    heroImageAlt: 'Salon interior with styling stations',
    headline: 'Your stylists’ hands are full. Your phone shouldn’t ring out.',
    pain:
      'Mid-blowout is exactly when the phone rings — and a client who can’t book on the first try books with the salon that answers. DMs, calls, and walk-in questions all compete with the client in the chair.',
    system: [
      { title: 'Chat agent books while you style', body: 'Website visitors ask about services, prices, and openings, and book straight into your calendar — without anyone putting down a hair dryer.' },
      { title: 'Voice receptionist takes every call', body: 'It answers with your salon’s tone, checks availability, books the appointment, and sends the client an SMS confirmation — 24/7, including Sundays and holidays.' },
      { title: 'Reminders and reviews on autopilot', body: 'Appointment reminders cut the no-shows that leave chairs empty; automatic review requests after each visit keep your Google profile growing.' },
    ],
    scenario: {
      title: 'Saturday, 11:30am',
      body: 'Your busiest morning. A bride-to-be calls about a group booking while both stylists are mid-colour. The AI answers, takes the party size and date, books a consultation for Tuesday, and texts you the details. She never hears a ringtone go dead — and the booking is on your calendar before lunch.',
    },
    faqs: [
      { q: 'Can it handle our service menu and prices?', a: 'Yes — it’s trained on your exact menu, prices, and stylists’ schedules. When the menu changes, the monthly care plan keeps it current.' },
      { q: 'Will it sound like a robot to my clients?', a: 'You approve the greeting and scripts before launch, and modern AI voices are natural enough that most callers simply get their booking done. Anyone who asks for a person gets your handoff rule — a text to you or a callback promise.' },
      { q: 'Does it work with my booking system?', a: 'It books into Google Calendar, Calendly, and most common booking tools. During setup we connect it to whatever you already use.' },
      { q: 'What does the whole system cost?', a: 'Individual pieces start at $300 setup. The full Growth System — website, chat, voice, and automations — is from $1,499 setup + $299/mo, flat.' },
    ],
  },
  {
    slug: 'real-estate',
    label: 'Real Estate',
    business: 'real estate business',
    accent: '#2563EB',
    heroImage: '/ai-systems/industry-real-estate.jpg',
    heroImageAlt: 'House exterior with a for-sale feel',
    headline: 'The first agent to respond usually wins the client.',
    pain:
      'Buyer leads go cold in minutes, not hours — an inquiry answered an hour later is usually already talking to another agent. But you can’t answer a Zillow inquiry mid-showing, and open-house weekends bury your inbox.',
    system: [
      { title: 'Instant response to every inquiry', body: 'Every form fill and portal lead gets an immediate, personal-sounding reply that asks the qualifying questions — budget, timeline, pre-approval — while the lead is still on their phone.' },
      { title: 'Voice receptionist during showings', body: 'Calls you can’t take are answered, qualified, and booked into your calendar as buyer consults or listing appointments, with a text summary waiting when you’re out.' },
      { title: 'Chat agent that knows your listings', body: 'Site visitors ask about a property and get real answers — beds, baths, neighbourhood, next open house — pulled from your own listing content, with their contact details captured.' },
    ],
    scenario: {
      title: 'Sunday, 3:00pm open house',
      body: 'You’re walking a couple through the kitchen when a relocation buyer calls about another listing. The AI answers, confirms the property is available, qualifies her budget and timeline, and books a private showing for Monday at 10am. You step out of the open house with a qualified appointment already on the calendar.',
    },
    faqs: [
      { q: 'Can it qualify leads the way I would?', a: 'You define the qualifying questions — budget, pre-approval, timeline, area — and approve the script. It asks them consistently on every single lead, which most agents never manage manually.' },
      { q: 'Does it work with leads from Zillow or Realtor.com?', a: 'Yes — portal leads that arrive by email or form can trigger the same instant-response automation as your website leads, all landing in one unified inbox.' },
      { q: 'Is this compliant for real estate communication?', a: 'The system only sends messages to people who contacted you first, and every automated text identifies your business. You review and approve all message templates before launch.' },
      { q: 'What if the client wants to talk to me directly?', a: 'That’s the point — the AI’s job is to hand you a qualified, scheduled conversation. Anyone who asks for you immediately gets your handoff rule: an instant text to you, or a promised callback time.' },
    ],
  },
]

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug)
}
