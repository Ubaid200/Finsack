import crypto from 'crypto'
import nodemailer from 'nodemailer'
import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const OTP_TTL_MS = 5 * 60 * 1000

function getSigningSecret() {
  return process.env.OTP_SECRET || process.env.SMTP_PASSWORD || ''
}

function hashOtp(email, otp, secret) {
  return crypto
    .createHmac('sha256', secret)
    .update(`${email}:${otp}`)
    .digest('hex')
}

function signPayload(payload, secret) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url')
  return `${encoded}.${sig}`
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

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return Response.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    )
  }

  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: 'Database configuration is missing (MONGODB_URI).' },
      { status: 503 }
    )
  }

  try {
    const db = await getDatabase()
    const [existingUser, existingCibilUser] = await Promise.all([
      db.collection('users').findOne({ email }),
      db.collection('cibil_score_requests').findOne({ email }),
    ])

    if (!existingUser && !existingCibilUser) {
      return Response.json(
        {
          error: 'Email not registered. Please sign up first.',
          needsSignup: true,
        },
        { status: 404 }
      )
    }
  } catch (err) {
    console.error('Failed to check user in MongoDB:', err)
    return Response.json(
      { error: 'Unable to verify account right now. Please try again.' },
      { status: 500 }
    )
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com'
  const port = Number(process.env.SMTP_PORT || 587)
  const user = process.env.SMTP_USER
  const password = process.env.SMTP_PASSWORD

  if (!user || !password) {
    return Response.json(
      { error: 'Email OTP service is not configured.' },
      { status: 503 }
    )
  }

  const otp = String(crypto.randomInt(100000, 1000000))
  const secret = getSigningSecret()
  const exp = Date.now() + OTP_TTL_MS
  const otpHash = hashOtp(email, otp, secret)
  const token = signPayload({ email, otpHash, exp }, secret)

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465,
    auth: {
      user,
      pass: password,
    },
  })

  try {
    await transporter.sendMail({
      from: user,
      to: email,
      subject: 'Your FinSack Login OTP',
      text: `Your FinSack login OTP is ${otp}. It is valid for 5 minutes. Do not share this code with anyone.`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="margin-bottom: 8px;">FinSack Login Verification</h2>
          <p>Use the following One-Time Password (OTP) to log in:</p>
          <p style="font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #2563eb; margin: 16px 0;">
            ${otp}
          </p>
          <p style="font-size: 13px; color: #475569;">
            This OTP is valid for 5 minutes. If you did not request this, please ignore this email.
          </p>
        </div>
      `,
    })
  } catch (err) {
    console.error('Failed to send OTP email:', err)
    return Response.json(
      { error: 'Unable to send OTP email. Please try again.' },
      { status: 502 }
    )
  }

  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  const headers = new Headers()
  headers.append(
    'Set-Cookie',
    `finsack_otp=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=300${secureFlag}`
  )

  return Response.json(
    { ok: true, message: 'OTP sent to your email address.' },
    { status: 200, headers }
  )
}
