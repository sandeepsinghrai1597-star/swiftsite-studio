# System 2A — WhatsApp Demo Bot: Deploy + Test (~30 minutes)

## Status
- Workflow JSON: VALID (10 nodes, 0 structural errors; both Code nodes syntax-checked)
- Booking engine: TESTED — real transcript produced by simulate_chat.mjs (emergency path, confirmation, owner alert all pass)
- Live Meta connection: NEEDS YOUR META APP (test number is free; I cannot create the app for you)

## Why Meta Cloud API direct (₹0 for the demo)
Verified July 2026: replies inside the 24-hour customer-service window are **free**. Since demo users message the bot first, every demo conversation costs ₹0. No BSP (AiSensy/Wati) needed for the demo phase.

## Deploy steps
1. developers.facebook.com → Create App → type "Business" → add **WhatsApp** product.
   Meta gives you a **free test number** + temporary access token instantly.
2. In n8n, set env vars: `WA_ACCESS_TOKEN`, `WA_PHONE_NUMBER_ID` (both shown on the WhatsApp > API Setup page), plus `GEMINI_API_KEY` (reuse DailyFix key).
3. Import `whatsapp_demo_bot.n8n.json` → **activate** the workflow.
4. Copy your two webhook URLs from the workflow (same path `wa-demo`, your n8n public URL).
   Meta App → WhatsApp → Configuration → Webhook:
   - Callback URL: `https://YOUR-N8N-DOMAIN/webhook/wa-demo`
   - Verify token: anything (the GET flow echoes hub.challenge regardless)
   - Subscribe to the **messages** field.
5. On the API Setup page, add your own phone as a recipient of the test number (Meta requires this for test numbers — up to 5 numbers).
6. Set `ownerNotifyNumber` inside the "Booking Engine" code node to your own WhatsApp number.

## THE EXACT TEST (do this on your phone)
Send these messages to the Meta test number, in order:
1. `Hi` → expect the Namaste menu with 3 options
2. `1` → expect it to ask your naam
3. `Rohit Verma` → expect the treatment list
4. `daant mein dard hai` → expect the ⚠️ same-day line + time question
5. `kal shaam 6 baje` → expect the confirmation summary
6. `yes` → expect ✅ booking confirmation AND a 🔔 owner alert on your own WhatsApp

Screenshot that conversation. That screenshot + the Bolti call recording = your complete demo kit.

## Expected transcript (this is the REAL output of the engine, executed during the build — your live test should match it)
See `verified_transcript.txt` in this folder.

## Per-client note (later, not now)
For a paying clinic you'll register a real number under a WABA. Inbound + replies stay free; only business-initiated templates cost money (₹1.09 marketing / ₹0.145 utility per message in India, per Meta's Jan 2026 rate card).
