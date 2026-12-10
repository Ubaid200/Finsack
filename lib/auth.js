import crypto from 'crypto'

export const AUTH_COOKIE_NAME = 'finsack_token'
const DEFAULT_EXPIRY_SECONDS = 7 * 24 * 60 * 60

export function getJwtSecret() {
  return (
    process.env.JWT_SECRET ||
    process.env.OTP_SECRET ||
    process.env.SMTP_PASSWORD ||
    ''
  )
}

export function parseCookies(cookieHeader) {
  const cookies = {}
  if (!cookieHeader) return cookies
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    cookies[key] = val
  }
  return cookies
}

export function signJwt(payload, expiresInSeconds = DEFAULT_EXPIRY_SECONDS) {
  const secret = getJwtSecret()
  if (!secret) {
    throw new Error('JWT signing secret is not configured.')
  }

  const now = Math.floor(Date.now() / 1000)
  const header = Buffer.from(
    JSON.stringify({ alg: 'HS256', typ: 'JWT' })
  ).toString('base64url')
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      iat: now,
      exp: now + expiresInSeconds,
    })
  ).toString('base64url')

  const signingInput = `${header}.${body}`
  const signature = crypto
    .createHmac('sha256', secret)
    .update(signingInput)
    .digest('base64url')

  return `${signingInput}.${signature}`
}

export function verifyJwt(token) {
  const secret = getJwtSecret()
  if (!token || !secret) return null

  const parts = token.split('.')
  if (parts.length !== 3) return null

  const [header, body, providedSig] = parts
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64url')

  const sigA = Buffer.from(providedSig)
  const sigB = Buffer.from(expectedSig)
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return null
  }

  try {
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    const now = Math.floor(Date.now() / 1000)
    if (decoded.exp && now > Number(decoded.exp)) {
      return null
    }
    return decoded
  } catch {
    return null
  }
}
