# System 4 — Onboarding Pipeline: Setup (~20 minutes)

## Status
- Workflow JSON: VALID (6 nodes, 0 errors); section-split logic TESTED
- Generation quality: VERIFIED — see verified_onboarding_run.md (real FAQ KB + voice script for a test intake)
- Live run: needs ANTHROPIC_API_KEY + the Apps Script forwarder below

## 1. Create the Google Form ("AI Front Desk — Client Onboarding")
Questions (all short answer unless noted):
1. Clinic/Business name*  → clinic_name
2. Owner name*            → owner_name
3. WhatsApp number*       → phone
4. Services offered* (paragraph) → services
5. Working hours*         → hours
6. Full address*          → address
7. Price policy (what can we say about charges?) → price_policy
8. 5 most common patient questions (paragraph)* → common_questions
9. Languages your patients speak → languages
10. Emergency/pain policy → emergency_policy

## 2. Apps Script forwarder (Google Forms can't call webhooks natively)
Form → three-dot menu → Script editor → paste, then add trigger "On form submit":

```javascript
const WEBHOOK = 'https://YOUR-N8N-DOMAIN/webhook/clinic-onboarding';
const KEYS = ['clinic_name','owner_name','phone','services','hours','address','price_policy','common_questions','languages','emergency_policy'];
function onSubmit(e) {
  const answers = e.response.getItemResponses().map(r => r.getResponse());
  const payload = {};
  KEYS.forEach((k, i) => payload[k] = String(answers[i] ?? ''));
  UrlFetchApp.fetch(WEBHOOK, { method: 'post', contentType: 'application/json', payload: JSON.stringify(payload) });
}
```

## 3. n8n side
- Import `onboarding_pipeline.n8n.json`, activate.
- Set env vars: `ANTHROPIC_API_KEY`, `MY_EMAIL`.
- Create a Drive folder "AI Front Desk Clients", paste its folder ID into the Drive node; connect your Drive + Gmail credentials (same Google OAuth you already set up for n8n).

## 4. Test
Fill the form once with the Dr. Das test data from verified_onboarding_run.md → within a minute you should get the email with both assets. Compare against the verified run.

## Client-facing use (fits your delivery protocol)
This IS your "collect required inputs in one organized form" step. Send the form link right after a client says yes; the pipeline turns their answers into a deployable bot config in one pass — no back-and-forth.
Cost per onboarding: one Sonnet call ≈ ₹4–6. Charged to the client inside the ₹15,000 setup fee.
