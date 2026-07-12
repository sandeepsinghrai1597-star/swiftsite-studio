// AI Front Desk — WhatsApp booking-flow engine.
// Deterministic state machine: costs ₹0 per message. LLM (Gemini Flash) is ONLY
// called for off-script questions via the needsLLM flag — the n8n workflow handles that branch.
// This exact function is pasted inside the n8n Code node, and is also used by
// simulate_chat.mjs and by src/lib/bookingFlow.ts in the dental repo.

export const CLINIC = {
  name: 'PearlCare Dental Clinic',           // per-client config — change on onboarding
  hours: 'Mon–Sat, 10am–8pm (Sunday closed)',
  services: ['Cleaning / Scaling', 'Root Canal (RCT)', 'Braces & Aligners', 'Teeth Whitening', 'Implants', 'Kids Dentistry'],
  ownerNotifyNumber: '91XXXXXXXXXX'
};

export function handleMessage(session, text) {
  // session: { state, name, treatment, slot } — persisted per phone number.
  // returns { reply, session, needsLLM, bookingComplete }
  const t = (text || '').trim();
  const lower = t.toLowerCase();
  const s = { ...session };

  const menu = `Namaste! 🙏 Welcome to *${CLINIC.name}*.\nMain aapki kaise madad kar sakta hoon?\n\n1️⃣ Appointment book karein\n2️⃣ Timings & address\n3️⃣ Services & charges\n\nBas number ya apna sawaal type karein.`;

  // Global intents work from any state
  if (/^(hi|hello|hey|namaste|menu|start)\b/i.test(lower) && s.state !== 'confirm') {
    return { reply: menu, session: { state: 'menu' }, needsLLM: false, bookingComplete: false };
  }
  if (/(timing|hours|address|kab khula|open)/i.test(lower)) {
    return { reply: `🕐 *${CLINIC.name}* timings: ${CLINIC.hours}.\n\nAppointment book karna ho toh *1* type karein.`, session: s, needsLLM: false, bookingComplete: false };
  }

  switch (s.state) {
    case undefined:
    case 'menu': {
      if (lower === '1' || /book|appointment|milna/i.test(lower)) {
        return { reply: 'Great! 😊 Appointment ke liye aapka *naam* bata dijiye?', session: { state: 'ask_name' }, needsLLM: false, bookingComplete: false };
      }
      if (lower === '2') {
        return { reply: `🕐 Timings: ${CLINIC.hours}.\n📍 Address ke liye humein call karein ya Google Maps par "${CLINIC.name}" search karein.\n\nBook karne ke liye *1* type karein.`, session: s, needsLLM: false, bookingComplete: false };
      }
      if (lower === '3') {
        return { reply: `🦷 Hamari services:\n${CLINIC.services.map(x => '• ' + x).join('\n')}\n\nExact charges checkup ke baad doctor batayenge. Appointment ke liye *1* type karein.`, session: s, needsLLM: false, bookingComplete: false };
      }
      // Off-script question → LLM branch answers it, then re-shows menu
      return { reply: null, session: s, needsLLM: true, bookingComplete: false };
    }
    case 'ask_name': {
      if (t.length < 2) return { reply: 'Apna naam type kar dijiye 🙂', session: s, needsLLM: false, bookingComplete: false };
      s.name = t; s.state = 'ask_treatment';
      return { reply: `Thank you ${s.name}! Kis cheez ke liye appointment chahiye?\n\n${CLINIC.services.map((x, i) => `${i + 1}️⃣ ${x}`).join('\n')}\n\nNumber ya naam type karein (pain/emergency ho toh "pain" likhein).`, session: s, needsLLM: false, bookingComplete: false };
    }
    case 'ask_treatment': {
      const idx = parseInt(lower, 10);
      if (/pain|dard|emergency/i.test(lower)) { s.treatment = 'EMERGENCY - tooth pain'; }
      else if (idx >= 1 && idx <= CLINIC.services.length) { s.treatment = CLINIC.services[idx - 1]; }
      else { s.treatment = t; }
      s.state = 'ask_slot';
      const urgent = s.treatment.startsWith('EMERGENCY') ? '⚠️ Pain ke case mein hum aaj hi dekhne ki koshish karenge. ' : '';
      return { reply: `${urgent}Kaunsa din aur time aapko suit karega? (jaise: "kal shaam 5 baje" ya "Saturday morning")\nClinic timings: ${CLINIC.hours}`, session: s, needsLLM: false, bookingComplete: false };
    }
    case 'ask_slot': {
      s.slot = t; s.state = 'confirm';
      return { reply: `Perfect! Confirm kar dijiye:\n\n👤 Naam: *${s.name}*\n🦷 Treatment: *${s.treatment}*\n🗓 Time: *${s.slot}*\n\nSahi hai? *Yes* type karein, ya *change* likhein.`, session: s, needsLLM: false, bookingComplete: false };
    }
    case 'confirm': {
      if (/^(yes|haan|ha|ok|confirm|y)\b/i.test(lower)) {
        const done = { ...s, state: 'done' };
        return { reply: `✅ Booking request mil gayi, ${s.name}!\nHamari team jaldi hi call/WhatsApp karke time *confirm* karegi.\n\n${CLINIC.name} chunne ke liye dhanyawad! 🙏`, session: done, needsLLM: false, bookingComplete: true };
      }
      if (/change|nahi|no|wrong/i.test(lower)) {
        return { reply: 'Koi baat nahi! Aapka naam phir se bata dijiye?', session: { state: 'ask_name' }, needsLLM: false, bookingComplete: false };
      }
      return { reply: 'Confirm karne ke liye *Yes* type karein, ya details badalne ke liye *change*.', session: s, needsLLM: false, bookingComplete: false };
    }
    default:
      return { reply: menu, session: { state: 'menu' }, needsLLM: false, bookingComplete: false };
  }
}

// Owner notification text generated on bookingComplete — sent to CLINIC.ownerNotifyNumber
export function ownerAlert(s, patientPhone) {
  return `🔔 *New booking request*\n👤 ${s.name}\n📞 ${patientPhone}\n🦷 ${s.treatment}\n🗓 ${s.slot}\nReply to patient to confirm the slot.`;
}
