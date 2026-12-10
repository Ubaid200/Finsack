import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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
    return Response.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email =
    typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''

  if (!name || name.length > 100) {
    return Response.json(
      { error: 'Please enter your full name.' },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return Response.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    )
  }

  try {
    const db = await getDatabase()
    const usersCollection = db.collection('users')

    const existing = await usersCollection.findOne({ email })
    if (existing) {
      return Response.json(
        { error: 'An account with this email already exists. Please log in.' },
        { status: 409 }
      )
    }

    const result = await usersCollection.insertOne({
      name,
      email,
      createdAt: new Date(),
    })

    return Response.json(
      { ok: true, id: result.insertedId.toString(), email },
      { status: 201 }
    )
  } catch (err) {
    console.error('Signup error:', err)
    return Response.json(
      { error: 'Unable to create account right now. Please try again.' },
      { status: 500 }
    )
  }
}
