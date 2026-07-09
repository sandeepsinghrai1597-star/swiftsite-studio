import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const days = Math.min(parseInt(searchParams.get('days') || '7'), 30)

  const eventTypeUri = process.env.CALENDLY_EVENT_TYPE_URI
  const apiToken = process.env.CALENDLY_API_TOKEN

  if (!eventTypeUri || !apiToken) {
    return NextResponse.json({ error: 'Calendly not configured' }, { status: 500 })
  }

  const startTime = new Date()
  const endTime = new Date()
  endTime.setDate(endTime.getDate() + days)

  const url = new URL('https://api.calendly.com/event_type_available_times')
  url.searchParams.set('event_type', eventTypeUri)
  url.searchParams.set('start_time', startTime.toISOString())
  url.searchParams.set('end_time', endTime.toISOString())

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 60 },
  })

  if (!response.ok) {
    console.error('Calendly availability error:', await response.text())
    return NextResponse.json({ error: 'Failed to fetch availability' }, { status: 502 })
  }

  const data = await response.json()

  const slots = (data.collection ?? [])
    .filter((slot: { invitees_remaining: number }) => slot.invitees_remaining > 0)
    .map((slot: { start_time: string }) => ({
      startTime: slot.start_time,
      display: new Date(slot.start_time).toLocaleString('en-IN', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata',
      }) + ' IST',
    }))

  return NextResponse.json({ slots })
}
