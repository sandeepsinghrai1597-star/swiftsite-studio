import { Project } from '@/lib/projects'

/* ─── Individual high-fidelity mockups ─────────────────────────── */

function PlumbingMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Inter,sans-serif', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)', background: p.colors.nav }}>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: '15px', letterSpacing: '-0.5px' }}>ProFix<span style={{ color: p.colors.accent }}> Plumbing</span></div>
        <div style={{ display: 'flex', gap: '18px', fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>
          {['Services','About','Reviews','Contact'].map(l => <span key={l}>{l}</span>)}
        </div>
        <div style={{ background: p.colors.accent, color: '#fff', fontSize: '11px', fontWeight: 700, padding: '7px 16px', borderRadius: '7px' }}>📞 Call Now</div>
      </div>

      {/* Hero — split layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '200px' }}>
        <div style={{ padding: '36px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: `${p.colors.accent}18`, border: `1px solid ${p.colors.accent}35`, color: p.colors.accent, fontSize: '10px', fontWeight: 700, padding: '4px 12px', borderRadius: '999px', marginBottom: '16px', width: 'fit-content', letterSpacing: '0.08em' }}>
            ⚡ 24/7 EMERGENCY SERVICE
          </div>
          <div style={{ color: '#fff', fontSize: '26px', fontWeight: 900, lineHeight: 1.1, marginBottom: '12px', letterSpacing: '-0.5px' }}>
            {p.tagline}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', lineHeight: 1.6, marginBottom: '20px' }}>
            Houston&rsquo;s trusted plumbing experts. Licensed, insured, and ready when you need us most.
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ background: p.colors.accent, color: '#fff', fontSize: '12px', fontWeight: 700, padding: '10px 20px', borderRadius: '8px', boxShadow: `0 0 24px ${p.colors.accent}40` }}>Get Free Quote</div>
            <div style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600, padding: '10px 20px', borderRadius: '8px' }}>Our Services</div>
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
            {['Licensed & Insured','5★ Rated','Same-Day'].map(t => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>
                <span style={{ color: '#10b981', fontSize: '12px' }}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
        {/* Right: Stats panel */}
        <div style={{ background: 'rgba(255,255,255,0.03)', borderLeft: '1px solid rgba(255,255,255,0.06)', padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
          {[['23+','Google calls in month 1'],['1.2s','Avg. page load'],['4 days','Delivered in']].map(([v,l]) => (
            <div key={l} style={{ padding: '14px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${p.colors.accent}25` }}>
              <div style={{ color: p.colors.accent, fontSize: '22px', fontWeight: 900, letterSpacing: '-1px' }}>{v}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', marginTop: '2px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services strip */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 28px' }}>
        <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>What We Fix</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {p.services.map(s => (
            <div key={s} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.07)`, borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '18px', marginBottom: '4px' }}>🔧</div>
              <div style={{ color: '#fff', fontSize: '11px', fontWeight: 700 }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SalonMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Inter,sans-serif', overflow: 'hidden' }}>
      {/* Full-bleed editorial hero */}
      <div style={{ position: 'relative', padding: '0', background: `linear-gradient(135deg, ${p.colors.bg} 0%, #0d0520 100%)` }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${p.colors.accent}18 0%, transparent 70%)` }} />
        {/* Nav */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 28px' }}>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Luxe<span style={{ color: p.colors.accent }}> Hair</span></div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
            {['Services','Gallery','Pricing','Book'].map(l => <span key={l}>{l}</span>)}
          </div>
          <div style={{ background: p.colors.accent, color: '#fff', fontSize: '11px', fontWeight: 700, padding: '7px 16px', borderRadius: '999px' }}>Book Now</div>
        </div>

        {/* Hero — centered editorial */}
        <div style={{ position: 'relative', textAlign: 'center', padding: '40px 40px 32px' }}>
          <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '14px', opacity: 0.8 }}>Toronto&rsquo;s Premier Salon</div>
          <div style={{ color: '#fff', fontSize: '32px', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-1px', marginBottom: '14px' }}>
            Where Beauty<br /><span style={{ color: p.colors.accent }}>Meets Precision</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', maxWidth: '320px', margin: '0 auto 24px', lineHeight: 1.6 }}>
            Expert colour, cuts, and treatments. Walk in looking good — walk out looking extraordinary.
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <div style={{ background: p.colors.accent, color: '#fff', fontSize: '12px', fontWeight: 700, padding: '11px 22px', borderRadius: '999px', boxShadow: `0 0 30px ${p.colors.accent}40` }}>Book Appointment</div>
            <div style={{ border: `1px solid ${p.colors.accent}40`, color: p.colors.accent, fontSize: '12px', fontWeight: 600, padding: '11px 22px', borderRadius: '999px' }}>View Services</div>
          </div>
        </div>

        {/* Service tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', padding: '0 20px 20px' }}>
          {[
            { name: 'Cuts & Styling', icon: '✂️', price: 'From $65' },
            { name: 'Color & Highlights', icon: '🎨', price: 'From $120' },
            { name: 'Keratin Treatment', icon: '✨', price: 'From $180' },
            { name: 'Bridal Hair', icon: '💍', price: 'From $220' },
          ].map(s => (
            <div key={s.name} style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${p.colors.accent}25`, borderRadius: '12px', padding: '14px 12px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', marginBottom: '6px' }}>{s.icon}</div>
              <div style={{ color: '#fff', fontSize: '11px', fontWeight: 700, marginBottom: '3px' }}>{s.name}</div>
              <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 600 }}>{s.price}</div>
            </div>
          ))}
        </div>

        {/* Review strip */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '16px 28px', display: 'flex', gap: '12px', background: 'rgba(0,0,0,0.2)' }}>
          <div style={{ display: 'flex', gap: '0' }}>
            {['#c084fc','#a855f7','#9333ea'].map((c,i) => (
              <div key={i} style={{ width: '26px', height: '26px', borderRadius: '50%', background: c, border: '2px solid #1a0a2e', marginLeft: i > 0 ? '-8px' : '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#fff', fontWeight: 700 }}>
                {['A','B','C'][i]}
              </div>
            ))}
          </div>
          <div>
            <div style={{ color: '#f59e0b', fontSize: '12px', marginBottom: '1px' }}>★★★★★</div>
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>41 bookings in first month</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function RestaurantMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Georgia,serif', overflow: 'hidden' }}>
      {/* Hero with warm gradient */}
      <div style={{ position: 'relative', background: `linear-gradient(160deg, ${p.colors.nav} 0%, #0a0300 100%)` }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 100% 80% at 50% 100%, ${p.colors.accent}15 0%, transparent 60%)` }} />

        {/* Nav */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: '14px', fontStyle: 'italic', letterSpacing: '0.05em' }}>Casa Bella</div>
          <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter,sans-serif' }}>
            {['Menu','Reservations','Private Events','About'].map(l => <span key={l}>{l}</span>)}
          </div>
          <div style={{ border: `1px solid ${p.colors.accent}`, color: p.colors.accent, fontSize: '11px', fontWeight: 700, padding: '7px 16px', borderRadius: '6px', fontFamily: 'Inter,sans-serif' }}>Reserve a Table</div>
        </div>

        {/* Hero */}
        <div style={{ position: 'relative', textAlign: 'center', padding: '44px 40px 32px' }}>
          <div style={{ color: p.colors.accent, fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '14px', fontFamily: 'Inter,sans-serif', fontWeight: 700 }}>Miami Beach · Established 2018</div>
          <div style={{ color: '#fff', fontSize: '30px', fontWeight: 900, lineHeight: 1.1, marginBottom: '14px', fontStyle: 'italic' }}>
            Authentic Italian.<br />Ocean Views.<br /><span style={{ color: p.colors.accent, fontStyle: 'normal' }}>Unforgettable.</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', fontFamily: 'Inter,sans-serif', maxWidth: '340px', margin: '0 auto 24px', lineHeight: 1.7 }}>
            Fresh pasta, wood-fired pizza, and handcrafted cocktails with a view of Biscayne Bay.
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', fontFamily: 'Inter,sans-serif' }}>
            <div style={{ background: p.colors.accent, color: '#fff', fontSize: '12px', fontWeight: 700, padding: '11px 24px', borderRadius: '7px', boxShadow: `0 0 30px ${p.colors.accent}35` }}>Reserve a Table</div>
            <div style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: '12px', fontWeight: 600, padding: '11px 24px', borderRadius: '7px' }}>View Menu</div>
          </div>
        </div>

        {/* Menu preview grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', padding: '0 20px 20px' }}>
          {[
            { cat: 'Antipasti', items: ['Bruschetta', 'Burrata', 'Prosciutto'], color: '#78350f' },
            { cat: 'Pasta', items: ['Carbonara', 'Amatriciana', 'Cacio e Pepe'], color: '#7c2d12' },
            { cat: 'Secondi', items: ['Branzino', 'Osso Buco', 'Bistecca'], color: '#92400e' },
          ].map(m => (
            <div key={m.cat} style={{ background: `rgba(255,255,255,0.05)`, border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '14px' }}>
              <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px', fontFamily: 'Inter,sans-serif' }}>{m.cat}</div>
              {m.items.map(item => (
                <div key={item} style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', marginBottom: '4px', fontStyle: 'italic' }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CoachMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Inter,sans-serif', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', background: p.colors.nav, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: '13px', letterSpacing: '-0.3px' }}>PEAK<span style={{ color: p.colors.accent }}>.</span></div>
        <div style={{ display: 'flex', gap: '18px', fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
          {['Programs','Results','About','Book'].map(l => <span key={l}>{l}</span>)}
        </div>
        <div style={{ border: `1px solid ${p.colors.accent}`, color: p.colors.accent, fontSize: '11px', fontWeight: 700, padding: '7px 16px', borderRadius: '7px' }}>Book Discovery Call</div>
      </div>

      {/* Hero */}
      <div style={{ position: 'relative', padding: '40px 28px 28px', background: `linear-gradient(160deg, ${p.colors.bg} 0%, #061f18 100%)` }}>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', background: `radial-gradient(ellipse at right, ${p.colors.accent}12 0%, transparent 70%)` }} />
        <div style={{ position: 'relative', maxWidth: '55%' }}>
          <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', background: `${p.colors.accent}15`, border: `1px solid ${p.colors.accent}35`, color: p.colors.accent, fontSize: '10px', fontWeight: 700, padding: '4px 12px', borderRadius: '999px', marginBottom: '16px', letterSpacing: '0.06em' }}>
            🏆 18 CLIENTS TRANSFORMED THIS MONTH
          </div>
          <div style={{ color: '#fff', fontSize: '28px', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Unlock Your<br />Potential.<br /><span style={{ color: p.colors.accent }}>Transform Your Life.</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', lineHeight: 1.7, marginBottom: '20px' }}>
            1-on-1 coaching designed to break through plateaus, build elite habits, and unlock the best version of you.
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ background: p.colors.accent, color: '#fff', fontSize: '12px', fontWeight: 700, padding: '10px 22px', borderRadius: '8px', boxShadow: `0 0 28px ${p.colors.accent}45` }}>Book Free Call</div>
            <div style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600, padding: '10px 22px', borderRadius: '8px' }}>See Programs</div>
          </div>
        </div>
      </div>

      {/* Social proof + programs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '12px 20px 20px' }}>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${p.colors.accent}25`, borderRadius: '12px', padding: '16px' }}>
          <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '10px' }}>PROGRAMS</div>
          {p.services.map(s => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '7px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: p.colors.accent, flexShrink: 0 }} />
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>{s}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[['18','Discovery calls / mo'],['Top 3','Google (local)'],['3 days','Delivered in']].map(([v,l]) => (
            <div key={l} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '10px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: p.colors.accent, fontSize: '18px', fontWeight: 900 }}>{v}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', textAlign: 'right' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RealtyMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Inter,sans-serif', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', background: p.colors.nav, borderBottom: `1px solid ${p.colors.accent}25` }}>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: '14px', letterSpacing: '0.05em' }}>METRO<span style={{ color: p.colors.accent }}> REALTY</span></div>
        <div style={{ display: 'flex', gap: '18px', fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
          {['Buy','Sell','Rent','About'].map(l => <span key={l}>{l}</span>)}
        </div>
        <div style={{ background: p.colors.accent, color: '#000', fontSize: '11px', fontWeight: 800, padding: '7px 16px', borderRadius: '6px' }}>Get in Touch</div>
      </div>

      {/* Hero */}
      <div style={{ padding: '36px 28px 24px', background: `linear-gradient(160deg, ${p.colors.bg} 0%, #060e18 100%)`, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%', background: `radial-gradient(ellipse at right center, ${p.colors.accent}10 0%, transparent 70%)` }} />
        <div style={{ position: 'relative' }}>
          <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '14px' }}>Vancouver&rsquo;s Trusted Agency</div>
          <div style={{ color: '#fff', fontSize: '26px', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.5px', marginBottom: '12px' }}>
            Your Home.<br />Your Investment.<br /><span style={{ color: p.colors.accent }}>Our Expertise.</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', lineHeight: 1.7, marginBottom: '20px', maxWidth: '380px' }}>
            Expert guidance through every step of buying, selling, or investing in Greater Vancouver real estate.
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ background: p.colors.accent, color: '#000', fontSize: '12px', fontWeight: 800, padding: '10px 20px', borderRadius: '8px' }}>View Listings</div>
            <div style={{ border: `1px solid ${p.colors.accent}40`, color: p.colors.accent, fontSize: '12px', fontWeight: 600, padding: '10px 20px', borderRadius: '8px' }}>Free Valuation</div>
          </div>
        </div>
      </div>

      {/* Listing cards */}
      <div style={{ padding: '0 20px 16px' }}>
        <div style={{ color: p.colors.accent, fontSize: '10px', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '10px', padding: '0 4px' }}>Featured Listings</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {[
            { type: 'Condo', area: 'Downtown', beds: '2 bd', price: '$1.2M' },
            { type: 'Detached', area: 'Westside', beds: '4 bd', price: '$3.4M' },
            { type: 'Townhouse', area: 'Burnaby', beds: '3 bd', price: '$1.8M' },
          ].map(l => (
            <div key={l.area} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.07)`, borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ height: '52px', background: `linear-gradient(135deg, ${p.colors.accent}25, ${p.colors.accent}08)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🏠</div>
              <div style={{ padding: '10px' }}>
                <div style={{ color: p.colors.accent, fontSize: '9px', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '2px' }}>{l.type} · {l.area}</div>
                <div style={{ color: '#fff', fontSize: '13px', fontWeight: 800 }}>{l.price}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', marginTop: '2px' }}>{l.beds} · Vancouver</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function HVACMockup({ p }: { p: Project }) {
  return (
    <div style={{ background: p.colors.bg, fontFamily: 'Inter,sans-serif', overflow: 'hidden' }}>
      {/* Nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', background: p.colors.nav, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: '14px' }}>Summit<span style={{ color: p.colors.accent }}> HVAC</span></div>
        <div style={{ display: 'flex', gap: '18px', fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}>
          {['Services','Emergency','About','Contact'].map(l => <span key={l}>{l}</span>)}
        </div>
        <div style={{ background: p.colors.accent, color: '#fff', fontSize: '11px', fontWeight: 700, padding: '7px 16px', borderRadius: '7px' }}>📞 Emergency Line</div>
      </div>

      {/* Emergency banner */}
      <div style={{ background: `${p.colors.accent}18`, border: `1px solid ${p.colors.accent}35`, padding: '9px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <span style={{ fontSize: '12px' }}>🚨</span>
        <span style={{ color: p.colors.accent, fontSize: '11px', fontWeight: 700 }}>24/7 EMERGENCY SERVICE AVAILABLE — Austin, TX</span>
      </div>

      {/* Hero */}
      <div style={{ padding: '36px 28px 24px', background: `linear-gradient(160deg, ${p.colors.bg} 0%, #020f02 100%)`, position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 60% 70% at 80% 50%, ${p.colors.accent}10 0%, transparent 70%)` }} />
        <div style={{ position: 'relative' }}>
          <div style={{ color: '#fff', fontSize: '26px', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.5px', marginBottom: '12px' }}>
            {p.tagline}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', lineHeight: 1.7, marginBottom: '20px' }}>
            Austin&rsquo;s most trusted HVAC company. Fast response, licensed technicians, upfront pricing.
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <div style={{ background: p.colors.accent, color: '#fff', fontSize: '12px', fontWeight: 700, padding: '10px 20px', borderRadius: '8px', boxShadow: `0 0 24px ${p.colors.accent}40` }}>Get Free Estimate</div>
            <div style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600, padding: '10px 20px', borderRadius: '8px' }}>Emergency Service</div>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['Licensed & Insured','Same-Day Service','Flat-Rate Pricing'].map(t => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>
                <span style={{ color: p.colors.accent }}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Service cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', padding: '12px 20px 20px' }}>
        {[
          { s: 'AC Installation', icon: '❄️' },
          { s: 'Furnace Repair', icon: '🔥' },
          { s: 'Emergency', icon: '🚨' },
          { s: 'Maintenance', icon: '🔧' },
        ].map(({ s, icon }) => (
          <div key={s} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.07)`, borderRadius: '10px', padding: '14px', textAlign: 'center' }}>
            <div style={{ fontSize: '20px', marginBottom: '6px' }}>{icon}</div>
            <div style={{ color: '#fff', fontSize: '10px', fontWeight: 700 }}>{s}</div>
            <div style={{ color: p.colors.accent, fontSize: '9px', marginTop: '4px' }}>Learn more →</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Router ────────────────────────────────────────────────────── */

export default function WebsiteMockup({ project }: { project: Project }) {
  switch (project.slug) {
    case 'profix-plumbing':     return <PlumbingMockup p={project} />
    case 'luxe-hair-studio':    return <SalonMockup p={project} />
    case 'casa-bella-dining':   return <RestaurantMockup p={project} />
    case 'peak-performance-coaching': return <CoachMockup p={project} />
    case 'metro-realty-group':  return <RealtyMockup p={project} />
    case 'summit-hvac-services':return <HVACMockup p={project} />
    default:                    return <PlumbingMockup p={project} />
  }
}
