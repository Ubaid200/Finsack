import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const ONEANDRO_VERIFY_OTP_URL =
  'https://prodcrmapi.oneandro.com/lead/verifyOtpForLeadApplication'
const ONEANDRO_ENCRYPT_LEAD_URL =
  'https://prodcrmapi.oneandro.com/lead/encrypt_lead_data'
const ONEANDRO_AFTER_VERIFY_URL =
  'https://prodcrmapi.oneandro.com/lead/afterVerifyotp'
const ONEANDRO_EQUIFAX_URL =
  'https://prodcrmapi.oneandro.com/lead/equifax'
const MOBILE_REGEX = /^[6-9][0-9]{9}$/

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const mobile =
    typeof body?.mobile === 'string' ? body.mobile.trim() : ''
  const otp = typeof body?.otp === 'string' ? body.otp.trim() : ''
  const accessToken =
    typeof body?.accessToken === 'string' ? body.accessToken.trim() : ''
  const leadId = body?.leadId

  if (!MOBILE_REGEX.test(mobile)) {
    return Response.json(
      { error: 'Please provide a valid 10-digit mobile number.' },
      { status: 400 }
    )
  }

  if (!/^[0-9]{4,6}$/.test(otp)) {
    return Response.json(
      { error: 'Please enter a valid OTP.' },
      { status: 400 }
    )
  }

  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    }
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`
    }

    const verifyRes = await fetch(ONEANDRO_VERIFY_OTP_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        mobile,
        otp,
        otpType: 'Consent OTP',
      }),
    })

    const rawText = await verifyRes.text()
    let verifyData = {}
    try {
      verifyData = rawText ? JSON.parse(rawText) : {}
    } catch {
      verifyData = {}
    }

    if (!verifyRes.ok || verifyData?.status === false) {
      return Response.json(
        {
          error:
            verifyData?.message ||
            verifyData?.error ||
            'Invalid OTP. Please check and try again.',
        },
        { status: verifyRes.ok ? 400 : verifyRes.status }
      )
    }

    let encryptData = null
    if (leadId) {
      const encryptRes = await fetch(
        `${ONEANDRO_ENCRYPT_LEAD_URL}/${encodeURIComponent(String(leadId))}`,
        {
          method: 'GET',
          headers,
        }
      )

      const encryptText = await encryptRes.text()
      try {
        encryptData = encryptText ? JSON.parse(encryptText) : {}
      } catch {
        encryptData = {}
      }

      if (!encryptRes.ok || encryptData?.status === false) {
        return Response.json(
          {
            error:
              encryptData?.message ||
              encryptData?.error ||
              'OTP verified, but failed to encrypt lead data.',
          },
          { status: encryptRes.ok ? 502 : encryptRes.status }
        )
      }
    }

    let afterVerifyData = null
    if (leadId) {
      const afterVerifyRes = await fetch(ONEANDRO_AFTER_VERIFY_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          mobile,
          lead_id: leadId,
          id: leadId,
          source_location: 'lenderIntegrationBureau',
          product_id: 'null',
          product_category_id: '',
          category_purpose_id: '',
          otpType: 'Consent OTP',
        }),
      })

      const afterVerifyText = await afterVerifyRes.text()
      try {
        afterVerifyData = afterVerifyText ? JSON.parse(afterVerifyText) : {}
      } catch {
        afterVerifyData = {}
      }

      if (!afterVerifyRes.ok || afterVerifyData?.status === false) {
        return Response.json(
          {
            error:
              afterVerifyData?.message ||
              afterVerifyData?.error ||
              'Encrypted lead data, but failed on afterVerifyotp.',
          },
          { status: afterVerifyRes.ok ? 502 : afterVerifyRes.status }
        )
      }
    }

    let equifaxData = null
    if (leadId) {
      const equifaxRes = await fetch(
        `${ONEANDRO_EQUIFAX_URL}/${encodeURIComponent(String(leadId))}`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            mobile_no: mobile,
          }),
        }
      )

      const equifaxText = await equifaxRes.text()
      try {
        equifaxData = equifaxText ? JSON.parse(equifaxText) : {}
      } catch {
        equifaxData = {}
      }

      if (!equifaxRes.ok || equifaxData?.status === false) {
        return Response.json(
          {
            error:
              equifaxData?.message ||
              equifaxData?.error ||
              'OTP verified, but unable to fetch CIBIL score.',
          },
          { status: equifaxRes.ok ? 502 : equifaxRes.status }
        )
      }
    }

    if (process.env.MONGODB_URI && leadId) {
      try {
        const db = await getDatabase()
        await db.collection('cibil_score_requests').updateOne(
          { leadId },
          {
            $set: {
              otpVerified: true,
              verifyResponse: verifyData,
              encryptResponse: encryptData,
              encryptedData: encryptData?.data || null,
              afterVerifyResponse: afterVerifyData,
              equifaxResponse: equifaxData,
              cibilScore: equifaxData?.data?.score ?? null,
              verifiedAt: new Date(),
            },
          }
        )
      } catch (dbErr) {
        console.error('Failed to update OTP verification in MongoDB:', dbErr)
      }
    }

    return Response.json(
      {
        ok: true,
        message:
          afterVerifyData?.message ||
          verifyData?.message ||
          'OTP Verified Successfully',
        verifyResponse: verifyData,
        encryptResponse: encryptData,
        afterVerifyResponse: afterVerifyData,
        equifaxResponse: equifaxData,
      },
      { status: 200 }
    )
  } catch (err) {
    console.error('Failed to verify OTP with OneAndro:', err)
    return Response.json(
      { error: 'Unable to verify OTP right now. Please try again.' },
      { status: 502 }
    )
  }
}
