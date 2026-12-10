export const runtime = 'nodejs'

const PIN_REGEX = /^[1-9][0-9]{5}$/
const ONEANDRO_PINCODE_URL =
  'https://prodcrmapi.oneandro.com/user/partner/check_pincode'
const ONEANDRO_TOKEN =
  'eyJhbGciOiJIUzI1NiIsImtpZCI6Im9uZS1hbmRyby1rZXkiLCJ0eXAiOiJKV1QifQ.eyJMZW5kZXJUeXBlIjoiIiwiZXhwIjoxNzk2NjQ2MDcyLCJqb3VybmV5U3RvcFBvaW50IjoiIiwianRpIjoiMWY0MWUyOTItMGIxOC00YjRlLTk0OTgtNDRjNjY3YjAyMGU2IiwibGVhZElkIjoiMzI1OTQ4Iiwicm9sZXMiOlsidXNlciIsImFkbWluIl19.IxrKEh6Gws-FuAsM4aMKPl1KhngCeq8u8jbPRQ3MHJw'

async function fetchFromIndiaPost(pincode) {
  const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`)
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  const entry = Array.isArray(data) ? data[0] : null
  const postOffice =
    entry?.Status === 'Success' && Array.isArray(entry?.PostOffice)
      ? entry.PostOffice[0]
      : null

  if (!postOffice) return null

  return {
    code: 'SUCCESS',
    status: true,
    status_code: 200,
    list: [
      {
        Region: (postOffice.District || postOffice.Block || postOffice.Name || '').toUpperCase(),
        State: (postOffice.State || '').toUpperCase(),
      },
    ],
  }
}

export async function POST(request) {
  let body

  try {
    body = await request.json()
  } catch {
    return Response.json(
      { status: false, error: 'Invalid request body.' },
      { status: 400 }
    )
  }

  const pincode =
    typeof body?.pincode === 'string' ? body.pincode.trim() : ''

  if (!PIN_REGEX.test(pincode)) {
    return Response.json(
      { status: false, error: 'Please provide a valid 6-digit pincode.' },
      { status: 400 }
    )
  }

  try {
    const res = await fetch(ONEANDRO_PINCODE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${ONEANDRO_TOKEN}`,
      },
      body: JSON.stringify({ pincode }),
    })

    const rawText = await res.text()
    let data = null
    try {
      data = rawText ? JSON.parse(rawText) : null
    } catch {
      data = null
    }

    if (res.ok && data?.status && Array.isArray(data?.list) && data.list[0]) {
      return Response.json(data, { status: 200 })
    }
  } catch {
    // Fall back to India Post lookup below
  }

  try {
    const fallbackData = await fetchFromIndiaPost(pincode)
    if (fallbackData) {
      return Response.json(fallbackData, { status: 200 })
    }

    return Response.json(
      { status: false, error: 'City & State not found for this PIN code.' },
      { status: 404 }
    )
  } catch {
    return Response.json(
      { status: false, error: 'Unable to reach pincode service.' },
      { status: 502 }
    )
  }
}
