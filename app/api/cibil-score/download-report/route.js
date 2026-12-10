import { getDatabase } from '@/lib/mongodb'

export const runtime = 'nodejs'

const ONEANDRO_DOWNLOAD_REPORT_URL =
  'https://prodcrmapi.oneandro.com/lead/download_equifax_report'

async function getFallbackToken(leadId) {
  if (!process.env.MONGODB_URI || !leadId) return ''
  try {
    const db = await getDatabase()
    const numericId = Number(leadId)
    const doc = await db.collection('cibil_score_requests').findOne({
      leadId: Number.isFinite(numericId) ? numericId : leadId,
    })
    return doc?.crmResponse?.refresh_token || doc?.crmResponse?.access_token || ''
  } catch {
    return ''
  }
}

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const leadId = body?.leadId
  const accessToken =
    typeof body?.accessToken === 'string' ? body.accessToken.trim() : ''

  if (!leadId) {
    return Response.json(
      { error: 'Lead ID is required to download the report.' },
      { status: 400 }
    )
  }

  try {
    const targetUrl = `${ONEANDRO_DOWNLOAD_REPORT_URL}/${encodeURIComponent(String(leadId))}&lead_type=customer`
    const headers = {}
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`
    }

    let upstreamRes = await fetch(targetUrl, {
      method: 'GET',
      headers,
    })

    if (upstreamRes.status === 401) {
      const fallbackToken = await getFallbackToken(leadId)
      if (fallbackToken && fallbackToken !== accessToken) {
        upstreamRes = await fetch(targetUrl, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${fallbackToken}`,
          },
        })
      }
    }

    const contentType = upstreamRes.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      const jsonData = await upstreamRes.json().catch(() => ({}))
      if (!upstreamRes.ok || jsonData?.status === false) {
        return Response.json(
          {
            error:
              jsonData?.message ||
              jsonData?.error ||
              'Unable to download Equifax report.',
          },
          { status: upstreamRes.ok ? 400 : upstreamRes.status }
        )
      }

      const base64Pdf =
        jsonData?.base64String || jsonData?.data?.base64String || ''
      if (base64Pdf) {
        const cleanBase64 = base64Pdf.replace(
          /^data:application\/pdf;base64,/,
          ''
        )
        const pdfBuffer = Buffer.from(cleanBase64, 'base64')
        return new Response(pdfBuffer, {
          status: 200,
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="equifax-cibil-report-${leadId}.pdf"`,
          },
        })
      }

      const downloadUrl =
        jsonData?.data?.url ||
        jsonData?.url ||
        jsonData?.download_url ||
        jsonData?.report_url ||
        ''

      return Response.json(
        {
          ok: true,
          downloadUrl,
          data: jsonData,
        },
        { status: 200 }
      )
    }

    if (!upstreamRes.ok) {
      return Response.json(
        { error: 'Unable to download Equifax report.' },
        { status: upstreamRes.status }
      )
    }

    const arrayBuffer = await upstreamRes.arrayBuffer()
    return new Response(arrayBuffer, {
      status: 200,
      headers: {
        'Content-Type': contentType || 'application/pdf',
        'Content-Disposition': `attachment; filename="equifax-cibil-report-${leadId}.pdf"`,
      },
    })
  } catch (err) {
    console.error('Failed to download Equifax report:', err)
    return Response.json(
      { error: 'Unable to download Equifax report right now.' },
      { status: 502 }
    )
  }
}
