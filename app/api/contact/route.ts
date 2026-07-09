import { NextRequest, NextResponse } from 'next/server'
import { getAdminDb } from '@/lib/firebase/admin'
import { FieldValue } from 'firebase-admin/firestore'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, business, industry, package: pkg, message, source } = body

    if (!name || !email || !business || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    await getAdminDb().collection('contact_submissions').add({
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
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact submission error:', error)
    return NextResponse.json({ error: 'Failed to submit. Please try again.' }, { status: 500 })
  }
}
