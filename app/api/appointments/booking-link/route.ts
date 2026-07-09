import { NextResponse } from 'next/server'

export async function GET() {
  const apiToken = process.env.CALENDLY_API_TOKEN
  const eventTypeUri = process.env.CALENDLY_EVENT_TYPE_URI

  if (!apiToken || !eventTypeUri) {
    return NextResponse.json({ error: 'Calendly not configured' }, { status: 500 })
  }

  const response = await fetch('https://api.calendly.com/scheduling_links', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      max_event_count: 1,
      owner: eventTypeUri,
      owner_type: 'EventType',
    }),
  })

  if (!response.ok) {
    console.error('Calendly scheduling link error:', await response.text())
    return NextResponse.json({ error: 'Failed to create booking link' }, { status: 502 })
  }

  const data = await response.json()
  return NextResponse.json({ bookingUrl: data.resource.booking_url })
}
