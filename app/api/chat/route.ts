import { NextRequest, NextResponse } from 'next/server'

// Live chat proxy. The real agent (RAG over your Pinecone knowledge base) lives
// in n8n; this route just forwards the visitor's message to N8N_CHAT_WEBHOOK_URL
// and returns the reply. Until that env var is set, it responds 503 so the
// front-end can fall back to the scripted demo. Never exposes the webhook URL
// or any key to the browser.
export async function POST(request: NextRequest) {
  const url = process.env.N8N_CHAT_WEBHOOK_URL
  if (!url) {
    return NextResponse.json(
      { error: 'Live chat is not configured yet.' },
      { status: 503 },
    )
  }

  let message = ''
  let sessionId: string | undefined
  try {
    const body = await request.json()
    message = (body?.message ?? '').toString().slice(0, 2000)
    sessionId = body?.sessionId
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (!message.trim()) {
    return NextResponse.json({ error: 'Empty message.' }, { status: 400 })
  }

  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 25000)
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.N8N_WEBHOOK_SECRET ? { 'x-webhook-secret': process.env.N8N_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({ message, sessionId }),
      signal: controller.signal,
    })
    clearTimeout(timeout)

    if (!res.ok) {
      return NextResponse.json({ error: 'Agent unavailable.' }, { status: 502 })
    }

    // n8n can return either { reply: "..." } or a raw string — handle both.
    const data = await res.json().catch(() => null)
    const reply =
      (data && (data.reply ?? data.output ?? data.text ?? data.message)) ||
      (typeof data === 'string' ? data : '')

    if (!reply) {
      return NextResponse.json({ error: 'Empty agent response.' }, { status: 502 })
    }

    return NextResponse.json({ reply })
  } catch (err) {
    console.error('Live chat proxy failed:', err)
    return NextResponse.json({ error: 'Agent unreachable.' }, { status: 502 })
  }
}
