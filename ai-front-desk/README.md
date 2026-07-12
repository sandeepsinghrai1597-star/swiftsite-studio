# AI Front Desk — Operating System (built 7 July 2026)

**Outcome:** all six systems are built. Three are verified with real test runs in this build; three are ready to go live the moment you plug in your accounts/keys (listed below).

## What's in each folder

| # | System | Files | Verified how |
|---|--------|-------|--------------|
| 1 | Lead Generator | `lead_generator.n8n.json`, `SETUP.md`, `test_lead_generator.mjs` | JSON structure valid (7 nodes, 0 errors); scoring/flatten logic executed with real output; malformed-LLM fallback tested. Live scrape needs your Places key. |
| 2A | WhatsApp Demo Bot | `whatsapp_demo_bot.n8n.json`, `booking_flow.mjs`, `simulate_chat.mjs`, `verified_transcript.txt`, `SETUP.md` | Full booking conversation executed for real — see verified_transcript.txt (emergency path, confirmation, owner alert). Meta connection needs your free test number. |
| 2B | Bolti Voice Agent | `bolti_agent_setup.md` | STUBBED — needs your Bolti account. Config, Hinglish prompt, and 5-point test-call checklist are copy-paste ready (₹7/min, 50 free minutes verified). |
| 3 | Outreach Drafter | `outreach_drafter.n8n.json`, `verified_draft_run.md`, `SETUP.md` | JSON valid (7 nodes, 0 errors); 5 real drafted messages produced with the workflow's exact prompt (against sample rows — live rows come from System 1). |
| 4 | Onboarding Pipeline | `onboarding_pipeline.n8n.json`, `verified_onboarding_run.md`, `SETUP.md` | JSON valid; split logic tested; a full test intake generated a real FAQ knowledge base + Bolti voice script. Apps Script forwarder included. |
| 5 | Ops & Retention | `ops_retention.n8n.json`, `test_ops_retention.mjs` | FULLY RUN against dummy logs: real weekly report + renewal reminder + referral message produced, all assertions passed. |
| 6 | Money & Legal Rails | `money_legal_rails.md` | Rule 15 verified by live search 7 July 2026. One page. |

## What only you can provide (nothing else is missing)
1. `GOOGLE_PLACES_API_KEY` — Google Cloud, Places API (New), with the quota cap from 01/SETUP.md (₹0 within free tier)
2. `GEMINI_API_KEY` — reuse your DailyFix key
3. `ANTHROPIC_API_KEY` — for Systems 3 and 4
4. Meta test number + `WA_ACCESS_TOKEN` + `WA_PHONE_NUMBER_ID` — free, 15 min at developers.facebook.com (02A/SETUP.md)
5. Bolti free-trial account + agent deployed from `bolti_agent_setup.md` — 15 min
6. Google Sheet IDs (Leads sheet; Ops sheet with Clients + Logs tabs) + your existing n8n Google credential connected to the nodes
7. Family member's decision + UPI setup from System 6

## Exact next action to send outreach message #1
1. Do items 1–2 above → import System 1 → run once → real leads appear in the sheet.
2. Do items 4–5 → run the 6-message WhatsApp test and the 5-point Bolti test call → screenshot + recording = your demo kit.
3. Do item 3 → run System 3 once → open the sheet → copy the top draft → send it from your WhatsApp Business app. That is message #1.
