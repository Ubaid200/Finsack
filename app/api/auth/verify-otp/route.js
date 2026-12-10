import crypto from 'crypto'
import { AUTH_COOKIE_NAME, parseCookies, signJwt } from '@/lib/auth'
import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

function getSigningSecret() {
  return process.env.OTP_SECRET || process.env.SMTP_PASSWORD || ''
}

function verifySignedToken(token, secret) {
  if (!token || !secret) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null

  const [encoded, providedSig] = parts
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url')

  const a = Buffer.from(providedSig)
  const b = Buffer.from(expectedSig)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null
  }

  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'))
  } catch {
    return null
  }
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const otp = typeof body?.otp === 'string' ? body.otp.trim() : ''

  if (!email || !/^[0-9]{6}$/.test(otp)) {
    return Response.json(
      { error: 'Please enter a valid 6-digit OTP.' },
      { status: 400 }
    )
  }

  const secret = getSigningSecret()
  const cookies = parseCookies(request.headers.get('cookie'))
  const payload = verifySignedToken(cookies.finsack_otp, secret)

  if (!payload || Date.now() > Number(payload.exp)) {
    return Response.json(
      { error: 'OTP expired or missing. Please request a new OTP.' },
      { status: 400 }
    )
  }

  if (payload.email !== email) {
    return Response.json(
      { error: 'Email does not match the OTP request.' },
      { status: 400 }
    )
  }

  const expectedHash = crypto
    .createHmac('sha256', secret)
    .update(`${email}:${otp}`)
    .digest('hex')

  const hashA = Buffer.from(String(payload.otpHash || ''))
  const hashB = Buffer.from(expectedHash)
  if (hashA.length !== hashB.length || !crypto.timingSafeEqual(hashA, hashB)) {
    return Response.json(
      { error: 'Invalid OTP. Please check and try again.' },
      { status: 400 }
    )
  }

  let userName = email.split('@')[0]
  if (process.env.MONGODB_URI) {
    try {
      const db = await getDatabase()
      const [userDoc, cibilDoc] = await Promise.all([
        db.collection('users').findOne({ email }),
        db.collection('cibil_score_requests').findOne({ email }),
      ])
      if (userDoc?.name) {
        userName = userDoc.name
      } else if (cibilDoc?.firstName) {
        userName = [cibilDoc.firstName, cibilDoc.lastName]
          .filter(Boolean)
          .join(' ')
      }
    } catch (err) {
      console.error('Failed to look up user profile:', err)
    }
  }

  const jwtToken = signJwt({ sub: email, email, name: userName })
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  const headers = new Headers()
  headers.append(
    'Set-Cookie',
    `finsack_otp=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`
  )
  headers.append(
    'Set-Cookie',
    `${AUTH_COOKIE_NAME}=${jwtToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800${secureFlag}`
  )

  return Response.json(
    { ok: true, user: { email, name: userName } },
    { status: 200, headers }
  )
}
