import { AUTH_COOKIE_NAME, parseCookies, verifyJwt } from '@/lib/auth'
import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const ONEANDRO_EQUIFAX_URL = 'https://prodcrmapi.oneandro.com/lead/equifax'

export async function GET(request) {
  const cookies = parseCookies(request.headers.get('cookie'))
  const payload = verifyJwt(cookies[AUTH_COOKIE_NAME])

  if (!payload?.email) {
    return Response.json(
      { authenticated: false, registered: false },
      { status: 200 }
    )
  }

  if (!process.env.MONGODB_URI) {
    return Response.json(
      { authenticated: true, registered: false },
      { status: 200 }
    )
  }

  const email = payload.email.trim().toLowerCase()

  try {
    const db = await getDatabase()
    const collection = db.collection('cibil_score_requests')

    const record = await collection.findOne(
      { email, leadId: { $exists: true, $ne: null } },
      { sort: { verifiedAt: -1, createdAt: -1 } }
    )

    if (!record || !record.leadId || !record.mobileNo) {
      return Response.json(
        { authenticated: true, registered: false },
        { status: 200 }
      )
    }

    const accessToken =
      record?.crmResponse?.refresh_token ||
      record?.crmResponse?.access_token ||
      ''
    let equifaxData = null

    if (accessToken && record.otpVerified) {
      try {
        const equifaxRes = await fetch(
          `${ONEANDRO_EQUIFAX_URL}/${encodeURIComponent(String(record.leadId))}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
              mobile_no: record.mobileNo,
            }),
          }
        )

        const rawText = await equifaxRes.text()
        const parsed = rawText ? JSON.parse(rawText) : null
        if (
          equifaxRes.ok &&
          parsed?.status !== false &&
          parsed?.data?.score !== undefined
        ) {
          equifaxData = parsed
          await collection.updateOne(
            { _id: record._id },
            {
              $set: {
                equifaxResponse: parsed,
                cibilScore: parsed.data.score,
                lastFetchedAt: new Date(),
              },
            }
          )
        }
      } catch {
        // Fall back to cached equifaxResponse below if available
      }
    }

    const finalEquifax = equifaxData || record.equifaxResponse || null
    if (!finalEquifax?.data || finalEquifax.data.score === undefined) {
      return Response.json(
        { authenticated: true, registered: false },
        { status: 200 }
      )
    }

    return Response.json(
      {
        authenticated: true,
        registered: true,
        leadId: record.leadId,
        mobileNo: record.mobileNo,
        accessToken,
        profile: {
          firstName: record.firstName || '',
          lastName: record.lastName || '',
          dob: record.dob || '',
          city: record.city || '',
          state: record.state || '',
          pinCode: record.pinCode || '',
          gender: record.gender || '',
        },
        equifaxResponse: finalEquifax,
      },
      { status: 200 }
    )
  } catch (err) {
    console.error('Failed to fetch user CIBIL score:', err)
    return Response.json(
      { authenticated: true, registered: false },
      { status: 200 }
    )
  }
}
