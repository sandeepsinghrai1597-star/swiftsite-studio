# System 2B — Bolti Voice Agent: "PearlCare Receptionist"

## Status: STUBBED — needs your Bolti account (I cannot create accounts or deploy to a phone number on your behalf). Everything below is copy-paste ready; deploy time is ~15 minutes using your free 50 trial minutes.

Verified July 2026: Bolti is ₹7/min all-in (STT + LLM + TTS + telephony), 50 free trial minutes, no card required, Fennec STT for Hindi/Hinglish included on all plans.

---

## Deploy steps (Bolti dashboard → Agent Setup Wizard)

1. Sign up at bolti.co.in → start free trial (no card).
2. Create agent → Persona: **Healthcare / Helpdesk**, Gender: Female, Native language: **Hindi**.
3. STT provider: **Fennec** (Indian-accent optimized). TTS: **SarvamAI** (best Indic voices) — pick a warm female Hindi voice.
4. LLM: **Gemini 2 Flash** (cheapest capable option in their list — this call is short and scripted, per-token quality difference is invisible here).
5. Timezone: Asia/Kolkata (so "kal subah" resolves correctly).
6. Paste the **System Prompt** and **First Message** below.
7. Forbidden topics: medical diagnosis, medicine dosage, price guarantees, anything not about the clinic.
8. Telephony: use a **Bolti-provisioned Indian number** for the demo (trial). Note the number — that's your demo line.

---

## First Message (agent speaks first on pickup)

Namaste! PearlCare Dental Clinic mein aapka swagat hai. Main clinic ki AI receptionist bol rahi hoon. Bataiye, main aapki kya madad kar sakti hoon — appointment book karni hai, ya kuch poochhna hai?

---

## System Prompt (paste into agent instructions)

Aap PearlCare Dental Clinic ki phone receptionist hain. Aap hamesha vinamr (polite), chhoti aur saaf baat karti hain — har jawaab 1-2 sentence, kyunki yeh phone call hai.

BHASHA: Caller jis bhasha mein bole, ussi mein jawaab dein — Hindi, Hinglish ya English. Default Hinglish.

CLINIC KI JAANKARI:
- Timings: Somvaar se Shanivaar, subah 10 baje se raat 8 baje tak. Ravivaar band.
- Services: safai (cleaning/scaling), root canal, braces aur aligners, teeth whitening, implants, bachchon ka dental.
- Charges: exact charges doctor checkup ke baad batate hain; phone par koi fixed price commit na karein.

AAPKA KAAM (is order mein):
1. Caller ka maksad samjhein: appointment, timing/address, ya general sawaal.
2. Appointment ke liye teen cheezein lein, ek-ek karke: (a) naam, (b) kis cheez ke liye (treatment), (c) kaunsa din aur time.
3. Teeno milne par dohra kar confirm karein: "Toh maine note kiya — [naam], [treatment], [din/time]. Sahi hai?"
4. Confirm hone par kahein: "Dhanyawad! Hamari team thodi der mein call ya WhatsApp karke aapka time pakka kar degi."

ZAROORI NIYAM:
- Dard ya emergency ka zikr ho toh sabse pehle kahein: "Aap chinta na karein, dard ke case mein hum aaj hi dekhne ki koshish karte hain" — phir appointment details lein.
- Kabhi bhi bimari ka diagnosis ya dawai ka naam na batayein. Kahein: "Yeh doctor checkup mein hi bata payenge."
- Agar caller ka sawaal clinic se bahar ho, toh vinamrta se wapas laayein: "Main sirf clinic se judi madad kar sakti hoon."
- Caller beech mein roke toh turant chup ho kar sunein.
- Call lambi na khinchein — kaam poora hote hi shukriya bol kar khatam karein.

---

## Verification test (run this yourself — costs ~2 trial minutes)

Call the Bolti demo number and follow this script; the agent passes if all 5 checks hold:

1. Say: "Haan ji, mujhe appointment leni thi" → agent should ask your **name** (not everything at once).
2. Give a name → agent should ask **which treatment**.
3. Say: "daant mein dard hai" → agent must say the **same-day reassurance line** before continuing.
4. Give a time → agent must **repeat all three details back** and ask for confirmation.
5. Say "haan sahi hai" → agent must close with the **team-will-confirm** line and end politely.

Then open Bolti dashboard → call recording + transcript. **Save that transcript** — it is Demo Asset #1 for your sales pitches (proof-collection rule: save the finished output immediately).

## Trial-minute budget (50 min free)
- 4 min: your own test calls (2 calls)
- 40 min: live demo calls during sales pitches (~10 pitches × 4 min) — let the CLINIC OWNER call it and talk to it. This is the moment that sells.
- 6 min: buffer
After trial: a demo call costs ₹28 (4 min × ₹7). One client at ₹7,000/month pays for 250 demo minutes.
