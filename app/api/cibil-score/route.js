import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/
const MOBILE_REGEX = /^[6-9][0-9]{9}$/
const PIN_REGEX = /^[1-9][0-9]{5}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALLOWED_GENDERS = new Set(['Male', 'Female', 'Other'])

const ONEANDRO_LEAD_URL = 'https://prodcrmapi.oneandro.com/lead/utm_token'
const ONEANDRO_GENERATE_OTP_URL =
  'https://prodcrmapi.oneandro.com/lead/generateotp'
const ONEANDRO_D_TOKEN =
  'c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JmNoZWNrX3Njb3JlPXRydWUmcHJvZHVjdF9pZD1udWxsJnNjb3JlX3R5cGU9RXF1aWZheCZjYW1wYWlnbl90eXBlPUNoZWNrQnVyZWF1JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9JmNhdGVnb3J5X3B1cnBvc2VfaWQ9JnNvdXJjZT1maW5zYWNrJnN1Yl9zb3VyY2U9d2Vic2l0ZSZqb3VybmV5U3RvcFBvaW50PSZMZW5kZXJUeXBlPSZ1dG1fc291cmNlPXFyX2dlbmVyYXRvciZsb2dpbl9pZD0zMjU5NDgmdG9rZW5fa2V5PVVuRW9tWVJO'

function cleanString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export async function POST(request) {
  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: 'Database configuration is missing (MONGODB_URI).' },
      { status: 503 }
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    )
  }

  const firstName = cleanString(body?.firstName)
  const middleName = cleanString(body?.middleName)
  const lastName = cleanString(body?.lastName)
  const gender = cleanString(body?.gender)
  const pan = cleanString(body?.pan).toUpperCase()
  const mobileNo = cleanString(body?.mobileNo)
  const dob = cleanString(body?.dob)
  const email = cleanString(body?.email).toLowerCase()
  const pinCode = cleanString(body?.pinCode)
  const city = cleanString(body?.city)
  const state = cleanString(body?.state)
  const consentAccepted = body?.consentAccepted === true

  if (!firstName || !lastName) {
    return Response.json(
      { error: 'First name and last name are required.' },
      { status: 400 }
    )
  }
  if (!ALLOWED_GENDERS.has(gender)) {
    return Response.json(
      { error: 'Please select a valid gender.' },
      { status: 400 }
    )
  }
  if (!PAN_REGEX.test(pan)) {
    return Response.json(
      { error: 'Please provide a valid 10-character PAN.' },
      { status: 400 }
    )
  }
  if (!MOBILE_REGEX.test(mobileNo)) {
    return Response.json(
      { error: 'Please provide a valid 10-digit mobile number.' },
      { status: 400 }
    )
  }
  if (!dob) {
    return Response.json(
      { error: 'Date of birth is required.' },
      { status: 400 }
    )
  }
  if (!EMAIL_REGEX.test(email)) {
    return Response.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    )
  }
  if (!PIN_REGEX.test(pinCode) || !city || !state) {
    return Response.json(
      { error: 'Valid PIN code, city, and state are required.' },
      { status: 400 }
    )
  }
  if (!consentAccepted) {
    return Response.json(
      { error: 'Please accept the data sharing consent checkbox.' },
      { status: 400 }
    )
  }

  const oneandroPayload = {
    leadData: {
      first_name: firstName,
      middle_name: middleName,
      last_name: lastName,
      mobile_no: mobileNo,
      pincode: pinCode,
      state,
      city,
      dob,
      email,
      gender,
      doc_no: pan,
      pan,
      is_consent: consentAccepted,
      lead_type: 'Customer',
      lead_id: '',
      utm: 'utm',
      lead_generated_through: '2',
    },
    d: ONEANDRO_D_TOKEN,
    agent_id: 'MA==',
  }

  try {
    const crmRes = await fetch(ONEANDRO_LEAD_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(oneandroPayload),
    })

    const crmData = await crmRes.json().catch(() => ({}))
    if (!crmRes.ok || !crmData?.leadId || !crmData?.access_token) {
      return Response.json(
        {
          error:
            crmData?.message ||
            crmData?.error ||
            'Failed to submit lead to CRM.',
        },
        { status: crmRes.ok ? 502 : crmRes.status }
      )
    }

    const otpRes = await fetch(ONEANDRO_GENERATE_OTP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${crmData.access_token}`,
      },
      body: JSON.stringify({
        mobile: mobileNo,
        reLogin: false,
        source_location: 'checkBureau',
        id: crmData.leadId,
        otpType: 'Equifax OTP',
      }),
    })

    const otpData = await otpRes.json().catch(() => ({}))
    if (!otpRes.ok || otpData?.status === false) {
      return Response.json(
        {
          error:
            otpData?.message ||
            otpData?.error ||
            'Lead created, but failed to generate OTP.',
        },
        { status: otpRes.ok ? 502 : otpRes.status }
      )
    }

    const db = await getDatabase()
    const collection = db.collection('cibil_score_requests')

    const result = await collection.insertOne({
      firstName,
      middleName,
      lastName,
      gender,
      pan,
      mobileNo,
      dob,
      email,
      pinCode,
      city,
      state,
      consentAccepted,
      leadId: crmData.leadId,
      crmResponse: crmData,
      otpResponse: otpData,
      createdAt: new Date(),
    })

    return Response.json(
      {
        ok: true,
        id: result.insertedId.toString(),
        leadId: crmData.leadId,
        otpSent: true,
        message: otpData?.message || 'OTP Sent Successfully',
        crmResponse: crmData,
        otpResponse: otpData,
      },
      { status: 201 }
    )
  } catch (err) {
    console.error('Failed to save CIBIL score request:', err)
    return Response.json(
      { error: 'Failed to save your details. Please try again.' },
      { status: 500 }
    )
  }
}
