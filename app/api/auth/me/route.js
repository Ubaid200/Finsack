import { AUTH_COOKIE_NAME, parseCookies, verifyJwt } from '@/lib/auth'

export const runtime = 'nodejs'

export async function GET(request) {
  const cookies = parseCookies(request.headers.get('cookie'))
  const token = cookies[AUTH_COOKIE_NAME]
  const payload = verifyJwt(token)

  if (!payload || !payload.email) {
    return Response.json({ authenticated: false, user: null }, { status: 200 })
  }

  return Response.json(
    {
      authenticated: true,
      user: {
        email: payload.email,
        name: payload.name || payload.email.split('@')[0],
      },
    },
    { status: 200 }
  )
}
