'use client'
import { motion } from 'framer-motion'

// Competitors (Tidio "120+ integrations", Synthflow "200+ platforms") win trust by showing
// the customer's existing tools. We show the stack we actually wire up for clients.
const integrations = [
  { name: 'Google Business Profile', initials: 'G', color: '#4285F4', tag: 'Get found locally' },
  { name: 'Google Calendar', initials: 'GC', color: '#34A853', tag: 'Bookings sync' },
  { name: 'Calendly', initials: 'C', color: '#006BFF', tag: 'Appointments' },
  { name: 'Stripe', initials: 'S', color: '#635BFF', tag: 'Take payments' },
  { name: 'Twilio', initials: 'T', color: '#F22F46', tag: 'SMS follow-ups' },
  { name: 'WhatsApp', initials: 'W', color: '#25D366', tag: 'Chat channel' },
  { name: 'Instagram DMs', initials: 'IG', color: '#E4405F', tag: 'Social leads' },
  { name: 'Gmail', initials: 'M', color: '#EA4335', tag: 'Lead alerts' },
  { name: 'HubSpot', initials: 'H', color: '#FF7A59', tag: 'Free CRM' },
  { name: 'QuickBooks', initials: 'QB', color: '#2CA01C', tag: 'Invoicing' },
  { name: 'n8n', initials: 'n8n', color: '#EA4B71', tag: 'Automation engine' },
  { name: 'Zapier', initials: 'Z', color: '#FF4F00', tag: '6,000+ apps' },
]

export default function IntegrationsWall() {
  return (
    <section className="bg-[#020817] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#2563EB] text-xs font-bold uppercase tracking-[0.2em] mb-3">Plays Well With Others</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Connected to the tools<br />you already use.
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto">
            We don&rsquo;t just hand you a website. We wire it into your calendar, phone, inbox, and CRM — so every lead lands somewhere you&rsquo;ll actually see it.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {integrations.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0d1117] p-4 group hover:border-white/[0.14] transition-colors duration-300"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-black shrink-0"
                style={{ backgroundColor: `${tool.color}18`, color: tool.color, border: `1px solid ${tool.color}30` }}
              >
                {tool.initials}
              </div>
              <div className="min-w-0">
                <p className="text-white font-bold text-sm truncate">{tool.name}</p>
                <p className="text-white/35 text-xs truncate">{tool.tag}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">
          Don&rsquo;t see your tool? If it has an API, we can connect it — that&rsquo;s what the automation layer is for.
        </p>
      </div>
    </section>
  )
}
