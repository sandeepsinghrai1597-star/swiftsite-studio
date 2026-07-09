import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { FieldValue } from 'firebase-admin/firestore'
import crypto from 'crypto'

function verifySignature(rawBody: string, signatureHeader: string, secret: string): boolean {
  const parts = signatureHeader.split(',')
  const t = parts.find(p => p.startsWith('t='))?.split('=')[1]
  const v1 = parts.find(p => p.startsWith('v1='))?.split('=')[1]
  if (!t || !v1) return false
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${t}.${rawBody}`)
    .digest('hex')
  try {
    return crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected))
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text()
  const signatureHeader = request.headers.get('calendly-webhook-signature') || ''
  const signingKey = process.env.CALENDLY_WEBHOOK_SIGNING_KEY

  if (signingKey && signatureHeader && !verifySignature(rawBody, signatureHeader, signingKey)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const event = JSON.parse(rawBody)
  const { event: eventType, payload } = event

  try {
    if (eventType === 'invitee.created') {
      const { scheduled_event, invitee } = payload
      await getAdminDb().collection('appointments').add({
        calendlyEventUri: scheduled_event.uri,
        calendlyInviteeUri: invitee.uri,
        name: invitee.name,
        email: invitee.email,
        startTime: scheduled_event.start_time,
        endTime: scheduled_event.end_time,
        eventName: scheduled_event.name,
        status: 'confirmed',
        source: invitee.questions_and_answers?.find((q: { question: string }) =>
          q.question.toLowerCase().includes('source'))?.answer || null,
        createdAt: FieldValue.serverTimestamp(),
      })
    } else if (eventType === 'invitee.canceled') {
      const { scheduled_event } = payload
      const snapshot = await getAdminDb()
        .collection('appointments')
        .where('calendlyEventUri', '==', scheduled_event.uri)
        .get()
      const updates = snapshot.docs.map(doc =>
        doc.ref.update({ status: 'canceled', canceledAt: FieldValue.serverTimestamp() })
      )
      await Promise.all(updates)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Calendly webhook error:', error)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}
