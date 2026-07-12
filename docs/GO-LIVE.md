# Go-Live Guide — every URL & secret, step by step

Fill these into **`.env`** (local) **and** Vercel (production — see the last section).
The site works without any of them; each one flips a specific feature live.

You **already have**: `GEMINI_API_KEY` (in `.env`) and an n8n instance (your DailyFix workflows).

**Fastest win:** do just **#1** below and website leads start flowing into n8n. Everything
else is optional and can be added later.

---

## 1. `N8N_INTAKE_WEBHOOK_URL` — where your contact/audit leads go
**What it does:** every Contact form + AI-readiness audit submission is POSTed here (on top of Firestore).

1. Open your n8n → **Workflows → + New**.
2. Add a node → search **Webhook** → add it.
   - **HTTP Method:** `POST`
   - **Path:** `website-lead`
   - **Authentication:** (optional) *Header Auth* — see #4.
3. Add a second node → **Google Sheets → Append row** → connect your existing Google credential → pick your **Leads** sheet/tab. Map the incoming fields (`name`, `email`, `phone`, `business`, `message`, `source`).
4. Click **Save**, then toggle **Active** (top-right switch). *Webhooks only work when the workflow is Active.*
5. Click the **Webhook** node → copy the **Production URL** (looks like `https://<your-n8n>/webhook/website-lead`).

```
N8N_INTAKE_WEBHOOK_URL=https://<your-n8n-host>/webhook/website-lead
```
> The `/webhook-test/...` URL only works while you click "Listen for test event". Always use the **Production URL** (`/webhook/...`).

---

## 2. `N8N_CHAT_WEBHOOK_URL` + `NEXT_PUBLIC_CHAT_LIVE` — the live on-site chat agent
**What it does:** turns the on-site chat from the scripted demo into your real AI agent.

1. In n8n → **+ New** workflow.
2. **Webhook** node → Method `POST`, Path `site-chat`, **Respond:** *Using 'Respond to Webhook' node*.
3. **AI Agent** node → set the model (Anthropic or Gemini, see #6/#7) → attach a **Pinecone Vector Store** as a tool (see #5) so it answers from your knowledge base. Set the user message to `{{ $json.body.message }}`.
4. **Respond to Webhook** node → Response Body: `{ "reply": "{{ $json.output }}" }`.
5. **Save** → **Active** → copy the Webhook node's **Production URL**.

```
N8N_CHAT_WEBHOOK_URL=https://<your-n8n-host>/webhook/site-chat
NEXT_PUBLIC_CHAT_LIVE=true
```
> Leave `NEXT_PUBLIC_CHAT_LIVE=false` until the agent is tested — the site falls back to the scripted demo automatically.

---

## 3. (nothing to create) `NEXT_PUBLIC_CHAT_LIVE`
Just a switch: `true` = live agent, `false`/blank = scripted demo. Covered in #2.

---

## 4. `N8N_WEBHOOK_SECRET` — locks your webhooks so only your site can call them
**What it does:** the site sends header `x-webhook-secret`; n8n rejects anyone without it.

1. Use this freshly generated value (or make your own long random string):
   ```
   N8N_WEBHOOK_SECRET=18d767a4abd80f836d6337af6f698438c26fb4d5daef0909
   ```
2. In **both** webhook nodes (#1 and #2) → **Authentication: Header Auth** → create a credential:
   - **Name:** `x-webhook-secret`
   - **Value:** the exact string above.
3. Save + keep the workflows Active.
> Optional but recommended. If you skip it, leave `N8N_WEBHOOK_SECRET` blank and set no auth on the nodes.

---

## 5. `PINECONE_API_KEY` + `PINECONE_INDEX` — the agent's knowledge base
**What it does:** stores your business info so the chat/voice agent answers from *your* content.

1. Go to **https://app.pinecone.io** → sign up (free tier is fine).
2. Left menu → **API Keys** → **Create API key** → copy it (starts with `pcsk_...`).
3. Left menu → **Indexes → Create index**:
   - **Name:** `swiftsite` (this becomes `PINECONE_INDEX`)
   - **Dimensions:** match your embedding model → **768** for Google `text-embedding-004`, **1536** for OpenAI. (Whatever your n8n embedding node uses.)
   - **Metric:** `cosine`
4. Copy the values:
```
PINECONE_API_KEY=pcsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
PINECONE_INDEX=swiftsite
```

---

## 6. `ANTHROPIC_API_KEY` — Claude (for the chat/voice agent & outreach drafts)
1. Go to **https://console.anthropic.com** → sign in.
2. **Settings → Billing** → add a small credit (e.g. $5).
3. **Settings → API Keys → Create Key** → name it `swiftsite` → **copy immediately** (starts `sk-ant-...`, shown once).
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```
> Use the latest Claude models in n8n (e.g. Claude Sonnet) for the agent.

---

## 7. `GEMINI_API_KEY` — already set ✅
It's already in your `.env` (reused from DailyFix). If you ever need a new one:
**https://aistudio.google.com/apikey → Create API key → copy.**

---

## 8. `WA_ACCESS_TOKEN` + `WA_PHONE_NUMBER_ID` — WhatsApp booking bot / lead alerts
**What it does:** lets n8n send/receive WhatsApp messages (the demo bot + instant lead alerts).
*(Your click-to-chat WhatsApp button already works without these — this is only for the automated bot.)*

1. Go to **https://developers.facebook.com** → **My Apps → Create App → Business**.
2. Add product **WhatsApp → Set up**.
3. On the **API Setup** page you'll see:
   - **Temporary access token** (valid 24h) → `WA_ACCESS_TOKEN`
   - **Phone number ID** → `WA_PHONE_NUMBER_ID`
   - a free **test number** to send from.
4. For production, create a **permanent** token: Business Settings → **System Users** → add user → **Generate token** → select the app → permissions `whatsapp_business_messaging`, `whatsapp_business_management`.
```
WA_ACCESS_TOKEN=EAAG...long-token
WA_PHONE_NUMBER_ID=1234567890
```
> Full walkthrough: `ai-front-desk/02-demo-assets/whatsapp-bot/SETUP.md`.

---

## 9. `NEXT_PUBLIC_DEMO_PHONE` — the voice-agent demo line shown on the site
Just the phone number visitors can call to hear the voice agent (your Bolti number, or a Twilio/WhatsApp line). No account step — paste the number:
```
NEXT_PUBLIC_DEMO_PHONE=+1 555 012 3456
```
> Voice agent setup: `ai-front-desk/02-demo-assets/bolti-voice/bolti_agent_setup.md`.

---

## 10. `NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL` — PayPal for the AI-system deposits
Your 3 website links are fixed amounts and can't be reused for the AI deposits.
1. **https://www.paypal.com** → **Pay & Get Paid → Payment links and buttons → Create link/button**.
2. Set a fixed amount (e.g. the AI deposit you charge) → **Create** → copy the link (`https://www.paypal.com/ncp/payment/XXXXXXXX`).
```
NEXT_PUBLIC_PAYPAL_AI_DEPOSIT_URL=https://www.paypal.com/ncp/payment/XXXXXXXX
```
> One link = one amount. If you want a different button per AI system, tell me the amounts and I'll wire separate links.

---

## 11. `GOOGLE_PLACES_API_KEY` — System 1 lead generator (runs inside n8n)
1. **https://console.cloud.google.com** → create/select a project.
2. **APIs & Services → Library** → enable **Places API (New)**.
3. **APIs & Services → Credentials → Create credentials → API key** → copy.
4. **Set a hard cap** so you can never be billed: the key's **Quotas** → set requests/day to `50` (per `ai-front-desk/01-lead-generator/SETUP.md`).
```
GOOGLE_PLACES_API_KEY=AIzaSy...
```

---

## Where to paste — local AND production

### Local (`.env`)
Open `d:\Desktop\ebook sales page\swiftsite-studio\.env` and fill the blank values in the
"AI Front Desk — live wiring" block at the bottom. Restart `npm run dev` after editing.

### Production (Vercel) — REQUIRED for the live site
Your local `.env` does **not** deploy. For the live site:
1. **vercel.com** → your project → **Settings → Environment Variables**.
2. Add each variable (Name + Value) for the **Production** (and Preview) environment.
   - `NEXT_PUBLIC_*` variables must be set **before** you deploy (they're baked in at build time).
3. **Deployments → ⋯ → Redeploy** so the new values take effect.

---

## Minimum to be "live" for leads
Just **#1** (`N8N_INTAKE_WEBHOOK_URL`). Everything else is optional and additive.

Once you paste the two n8n webhook URLs, send them to me and I'll test the full round-trip end to end.
