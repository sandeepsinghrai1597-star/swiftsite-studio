# System 3 — Outreach Drafter: Setup (5 minutes)

## Status
- Workflow JSON: VALID (7 nodes, 0 errors)
- Drafting quality: VERIFIED — see verified_draft_run.md for 5 real drafted messages
- Live run: needs your ANTHROPIC_API_KEY in n8n env + the same Sheet ID as System 1

## Setup
1. Add `ANTHROPIC_API_KEY` to n8n environment variables.
2. Paste your Leads Sheet ID into both Google Sheets nodes; connect your existing Sheets credential.
3. Last node pings you on Telegram when drafts are ready — if you don't use Telegram, delete that node (drafts are already in the sheet) or swap it for a Gmail node.
4. Runs daily 21:30 IST — 30 min after nothing conflicts with your DailyFix 21:00 job.

## The one rule that protects you
This workflow only WRITES DRAFTS to the sheet. **You send them manually from your WhatsApp Business app** (copy → paste → send, ~5 minutes for 5 messages).

Why manual, verified July 2026: Meta's API requires user opt-in for business-initiated messages. Blasting cold templates to scraped numbers via the API gets the number banned fast, and marketing templates cost ₹1.09 each anyway. Manual sends from the normal WhatsApp Business app are how every Indian agency does first-touch — free, and if a few people don't respond, your number's health survives. Keep it to 5/day from your business number; stop messaging anyone who says no.

## Cost per day
5 drafts × Claude Haiku ≈ ₹1.5/day. The one client-visible text step gets the good model (skill rule 18); everything else in the stack is code or Flash.
