import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const ONEANDRO_DETAIL_URL =
  'https://prodcrmapi.oneandro.com/lead/equifaxDetail'
const FACTOR_REGEX = /^[A-Za-z0-9_-]{2,40}$/

async function getFallbackTokens(leadId) {
  if (!process.env.MONGODB_URI || !leadId) return []
  try {
    const db = await getDatabase()
    const numericId = Number(leadId)
    const idCandidates = Number.isFinite(numericId)
      ? [numericId, String(leadId)]
      : [String(leadId)]
    const doc = await db.collection('cibil_score_requests').findOne({
      leadId: { $in: idCandidates },
    })
    return [
      doc?.crmResponse?.refresh_token,
      doc?.crmResponse?.access_token,
    ].filter((token, idx, arr) => typeof token === 'string' && token.trim() && arr.indexOf(token) === idx)
  } catch {
    return []
  }
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const factorName =
    typeof body?.factorName === 'string' ? body.factorName.trim() : ''
  const leadId = body?.leadId
  const accessToken =
    typeof body?.accessToken === 'string' ? body.accessToken.trim() : ''

  if (!FACTOR_REGEX.test(factorName) || !leadId) {
    return Response.json(
      { error: 'Factor name and lead ID are required.' },
      { status: 400 }
    )
  }

  try {
    const targetUrl = `${ONEANDRO_DETAIL_URL}/${encodeURIComponent(factorName)}/${encodeURIComponent(String(leadId))}`
    const headers = {
      Accept: 'application/json',
    }
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`
    }

    let upstreamRes = await fetch(targetUrl, {
      method: 'GET',
      headers,
    })

    if (upstreamRes.status === 401) {
      const fallbackTokens = await getFallbackTokens(leadId)
      for (const fallbackToken of fallbackTokens) {
        if (fallbackToken === accessToken) continue
        upstreamRes = await fetch(targetUrl, {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${fallbackToken}`,
          },
        })
        if (upstreamRes.status !== 401) break
      }
    }

    const rawText = await upstreamRes.text()
    let data = {}
    try {
      data = rawText ? JSON.parse(rawText) : {}
    } catch {
      data = {}
    }

    if (!upstreamRes.ok || data?.status === false) {
      return Response.json(
        {
          error:
            data?.message ||
            data?.error ||
            (upstreamRes.status === 401
              ? 'Your CIBIL session has expired. Please re-verify your CIBIL score.'
              : `Unable to fetch factor details right now (HTTP ${upstreamRes.status}).`),
        },
        { status: upstreamRes.ok ? 400 : upstreamRes.status }
      )
    }

    const detail = Array.isArray(data?.data) ? data.data[0] : data?.data || null
    return Response.json({ ok: true, detail, raw: data }, { status: 200 })
  } catch (err) {
    console.error('Failed to fetch Equifax factor detail:', err)
    return Response.json(
      { error: 'Unable to fetch factor details right now.' },
      { status: 502 }
    )
  }
}
