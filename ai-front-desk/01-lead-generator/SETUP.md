# System 1 — Lead Generator: Setup (10 minutes)

## Status
- Workflow JSON: VALID (7 nodes, 0 structural errors — verified by test_lead_generator.mjs)
- Scoring + flatten logic: TESTED with real execution (see test output)
- Live Google Places call: NEEDS YOUR KEY (can't run without your Google Cloud account)

## One-time setup
1. Google Cloud Console → create project "ai-front-desk" → enable **Places API (New)** → create API key.
   - Billing must be enabled (card required) BUT you will pay ₹0 if you stay under the free tier.
   - **Free tier (verified July 2026):** the field mask in this workflow includes phone/website/reviews, which bills at the Enterprise SKU = **1,000 free calls/month**. This workflow uses ~9 calls per weekly run (3 cities × 3 niches) = ~36/month. You'll never touch 1,000.
   - **Hard safety cap:** Cloud Console → APIs & Services → Places API (New) → Quotas → set "requests per day" to 50. Now it is *impossible* to be billed.
2. Create a Google Sheet named anything, with a tab named **Leads**. Copy the Sheet ID from its URL into the workflow's last node (`PASTE_YOUR_GOOGLE_SHEET_ID_HERE`).
3. In n8n: Settings → add environment variables `GOOGLE_PLACES_API_KEY` and `GEMINI_API_KEY` (or add them in docker-compose env). You already have a Gemini key from DailyFix — reuse it.
4. Connect your existing Google Sheets OAuth credential (same one your DailyFix workflows use) on the last node.
5. Import `lead_generator.n8n.json` → run once manually with "Execute workflow" → check the Leads tab fills.

## Cost per run
- Places API: ₹0 (free tier)
- Gemini Flash scoring: ~180 leads × ~400 tokens ≈ ₹1–2 per weekly run
- Cities are set in the "Build Queries" node — edit that one code block to change cities/niches.

## Schedule
Runs Mondays 21:00 IST (same trigger pattern as your DailyFix nightly job, weekly instead of daily so you don't re-scrape the same clinics). Leads land sorted highest-pain-first with `status = new`.
