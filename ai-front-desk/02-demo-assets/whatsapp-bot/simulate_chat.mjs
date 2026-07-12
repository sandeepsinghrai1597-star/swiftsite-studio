// Runs a scripted patient conversation through the real booking engine and prints the transcript.
import { handleMessage, ownerAlert } from './booking_flow.mjs';

const patientMessages = [
  'Hi',
  'kya aap log Sunday ko khulte ho?',   // hours intent from menu state
  '1',                                   // start booking
  'Rohit Verma',
  'daant mein bahut dard hai',           // emergency path
  'aaj shaam 6 baje',
  'yes'
];

let session = {};
console.log('=== SIMULATED WHATSAPP CONVERSATION (real engine execution) ===\n');
for (const msg of patientMessages) {
  const res = handleMessage(session, msg);
  session = res.session;
  console.log(`PATIENT: ${msg}`);
  if (res.needsLLM) {
    console.log(`BOT:     [→ Gemini Flash FAQ branch would answer this, then re-show menu]`);
  } else {
    console.log(`BOT:     ${res.reply.replace(/\n/g, '\n         ')}`);
  }
  if (res.bookingComplete) {
    console.log(`\n--- OWNER WHATSAPP ALERT (auto-sent) ---`);
    console.log(ownerAlert(session, '+91 98765 11111'));
  }
  console.log('');
}
