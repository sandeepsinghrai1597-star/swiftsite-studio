// Runs the EXACT report/renewal/referral engine from the Code node against dummy data.
const clients = [
  { client_id: 1, clinic_name: 'Dr. Das Dental Clinic', owner_name: 'Dr. Anup Das', owner_whatsapp: '9198640XXXXX', monthly_fee: 7000, renewal_date: '2026-07-10' }
];
const daysAgo = d => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
const logs = [
  { client_id: 1, date: daysAgo(1), channel: 'whatsapp', type: 'booking', patient_name: 'Rohit Verma', detail: 'RCT — kal shaam 6 baje' },
  { client_id: 1, date: daysAgo(2), channel: 'voice',    type: 'booking', patient_name: 'Meena Devi', detail: 'Cleaning — Saturday 11am' },
  { client_id: 1, date: daysAgo(2), channel: 'whatsapp', type: 'enquiry', patient_name: '', detail: 'braces charges' },
  { client_id: 1, date: daysAgo(3), channel: 'whatsapp', type: 'missed_catch', patient_name: 'Unknown', detail: '11:40pm — pain enquiry, booked next morning' },
  { client_id: 1, date: daysAgo(3), channel: 'voice',    type: 'booking', patient_name: 'S. Baruah', detail: 'Kids checkup — Monday 5pm' },
  { client_id: 1, date: daysAgo(4), channel: 'whatsapp', type: 'booking', patient_name: 'Priya K', detail: 'Whitening — Friday 4pm' },
  { client_id: 1, date: daysAgo(5), channel: 'voice',    type: 'booking', patient_name: 'Anil G', detail: 'Extraction — Tuesday 12pm' },
  { client_id: 1, date: daysAgo(6), channel: 'whatsapp', type: 'enquiry', patient_name: '', detail: 'Sunday open?' },
  { client_id: 1, date: daysAgo(9), channel: 'whatsapp', type: 'booking', patient_name: 'OLD — outside window', detail: 'should NOT appear' }
];

// --- engine (verbatim logic from the n8n Code node) ---
const now = new Date();
const weekAgo = new Date(now.getTime() - 7 * 864e5);
const out = [];
for (const c of clients) {
  const rows = logs.filter(l => String(l.client_id) === String(c.client_id) && new Date(l.date) >= weekAgo);
  const bookings = rows.filter(r => r.type === 'booking');
  const enquiries = rows.filter(r => r.type === 'enquiry');
  const afterHours = rows.filter(r => r.type === 'missed_catch');
  const voiceCalls = rows.filter(r => r.channel === 'voice');
  const fee = Number(c.monthly_fee || 7000);
  const estValue = Math.round((bookings.length * 0.5) * 800);
  const lines = [];
  lines.push(`📊 *${c.clinic_name} — Weekly AI Front Desk Report*`);
  lines.push(`(${weekAgo.toISOString().slice(0,10)} to ${now.toISOString().slice(0,10)})`);
  lines.push('');
  lines.push(`✅ Appointments booked by AI: *${bookings.length}*`);
  lines.push(`💬 Patient enquiries answered: *${enquiries.length}*`);
  lines.push(`🌙 After-hours leads caught (jab clinic band tha): *${afterHours.length}*`);
  lines.push(`📞 Voice calls handled: *${voiceCalls.length}*`);
  if (bookings.length) {
    lines.push('');
    lines.push('*Is hafte ke bookings:*');
    for (const b of bookings.slice(0, 8)) lines.push(`• ${b.patient_name || 'Patient'} — ${b.detail || ''}`.trim());
  }
  lines.push('');
  lines.push(`💡 Andaazan value agar aadhe bhi patient bane: ~₹${estValue.toLocaleString('en-IN')} (aapka plan: ₹${fee.toLocaleString('en-IN')}/month)`);
  lines.push('');
  lines.push('Koi sawaal ho toh seedha reply karein. — Sandeep, SwiftSite Studio');
  const report = lines.join('\n');
  const renewal = c.renewal_date ? new Date(c.renewal_date) : null;
  const daysToRenewal = renewal ? Math.ceil((renewal - now) / 864e5) : null;
  const renewalMsg = (daysToRenewal !== null && daysToRenewal <= 5 && daysToRenewal >= 0)
    ? `Namaste ${c.owner_name} ji! Aapka AI Front Desk plan ${c.renewal_date} ko renew hoga (₹${fee.toLocaleString('en-IN')}). Is mahine AI ne ${bookings.length} bookings + ${enquiries.length} enquiries handle ki hain. UPI se renew kar sakte hain — details bhej dun?`
    : '';
  const referralMsg = (bookings.length >= 5)
    ? `${c.owner_name} ji, is hafte AI ne aapke liye ${bookings.length} appointments book ki 🎉 Agar aapke kisi doctor/salon-owner dost ko bhi calls miss hone ki problem hai, toh unka number share kar dijiye — unke pehle mahine par aapko ₹2,000 ka credit milega.`
    : '';
  out.push({ report, renewalMsg, referralMsg, bookings: bookings.length });
}

const r = out[0];
console.log('=== WEEKLY REPORT (real engine output) ===\n');
console.log(r.report);
console.log('\n=== RENEWAL TRIGGER ===\n' + (r.renewalMsg || '(not due)'));
console.log('\n=== REFERRAL TRIGGER ===\n' + (r.referralMsg || '(threshold not met)'));

// Assertions
if (r.bookings !== 5) { console.error(`ASSERT FAIL: expected 5 bookings in window, got ${r.bookings}`); process.exit(1); }
if (r.report.includes('outside window')) { console.error('ASSERT FAIL: old log leaked into report'); process.exit(1); }
if (!r.renewalMsg) { console.error('ASSERT FAIL: renewal due 2026-07-10 not triggered'); process.exit(1); }
if (!r.referralMsg) { console.error('ASSERT FAIL: referral trigger (>=5 bookings) not fired'); process.exit(1); }
console.log('\nALL ASSERTIONS PASSED');
