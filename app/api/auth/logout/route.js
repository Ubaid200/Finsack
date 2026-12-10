import { AUTH_COOKIE_NAME } from '@/lib/auth'

export const runtime = 'nodejs'

export async function POST() {
  const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  const headers = new Headers()
  headers.append(
    'Set-Cookie',
    `${AUTH_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureFlag}`
  )

  return Response.json({ ok: true }, { status: 200, headers })
}
