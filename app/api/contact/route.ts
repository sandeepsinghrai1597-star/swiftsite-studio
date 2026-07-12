import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { FieldValue } from 'firebase-admin/firestore'

// Optional Front Desk wiring: when N8N_INTAKE_WEBHOOK_URL is set, every lead is
// also forwarded to the n8n intake pipeline (System 1 / Onboarding). It's
// additive and best-effort — Firestore is always the source of truth, and a
// slow or down n8n never blocks or fails the visitor's submission.
async function forwardToN8n(payload: Record<string, unknown>) {
  const url = process.env.N8N_INTAKE_WEBHOOK_URL
  if (!url) return
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)
    await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.N8N_WEBHOOK_SECRET ? { 'x-webhook-secret': process.env.N8N_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    clearTimeout(timeout)
  } catch (err) {
    // Never surface n8n problems to the visitor — just log for us.
    console.error('n8n intake forward failed:', err)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, business, industry, package: pkg, message, source } = body

    if (!name || !email || !business || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const lead = {
      name,
      email,
      phone: phone || null,
      business,
      industry: industry || null,
      package: pkg || null,
      message,
      source: source || null,
      submittedAt: FieldValue.serverTimestamp(),
      status: 'new',
    }

    await getAdminDb().collection('contact_submissions').add(lead)

    // Forward to the Front Desk pipeline (no-op until the webhook URL is set).
    await forwardToN8n({
      name,
      email,
      phone: phone || null,
      business,
      industry: industry || null,
      package: pkg || null,
      message,
      source: source || null,
      submittedAt: new Date().toISOString(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json({ error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
