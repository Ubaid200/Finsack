'use client'

import { useEffect, useState } from 'react'

function getFactorBarPercent(item) {
  const name = (item?.name || item?.header || '').toLowerCase()
  const rawVal = String(item?.value ?? '')
  const num = parseFloat(rawVal.replace(/[^0-9.]/g, ''))

  if (name.includes('payment')) {
    return Number.isFinite(num) ? Math.min(100, Math.max(12, num)) : 90
  }
  if (name.includes('limit')) {
    // Lower credit utilization is healthier
    return Number.isFinite(num)
      ? Math.min(100, Math.max(15, 100 - Math.min(num, 85)))
      : 80
  }
  if (name.includes('age')) {
    const yrsMatch = rawVal.match(/(\d+)\s*yr/i)
    const yrs = yrsMatch ? Number(yrsMatch[1]) : 2
    return Math.min(100, Math.max(25, Math.round((yrs / 10) * 100)))
  }
  if (name.includes('account')) {
    return Number.isFinite(num) ? Math.min(100, Math.max(25, num * 15)) : 65
  }
  if (name.includes('enquir')) {
    // Fewer recent enquiries is healthier
    return Number.isFinite(num)
      ? Math.max(20, 100 - Math.min(num, 8) * 10)
      : 90
  }
  return 75
}

function getScoreMeta(score) {
  if (score >= 750) {
    return {
      badgeBg: 'bg-emerald-100 text-emerald-800',
      accent: '#10B981',
      label: 'Excellent',
    }
  }
  if (score >= 650) {
    return {
      badgeBg: 'bg-blue-100 text-blue-800',
      accent: '#3B82F6',
      label: 'Good',
    }
  }
  if (score >= 550) {
    return {
      badgeBg: 'bg-amber-100 text-amber-800',
      accent: '#F59E0B',
      label: 'Fair',
    }
  }
  return {
    badgeBg: 'bg-red-100 text-red-800',
    accent: '#EF4444',
    label: 'Needs Improvement',
  }
}

export default function CibilScoreDashboard({
  result,
  leadId = null,
  accessToken = '',
  onDownloadReport,
  downloadingReport = false,
  compact = false,
}) {
  const [selectedFactor, setSelectedFactor] = useState(null)
  const [detailData, setDetailData] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailError, setDetailError] = useState('')

  useEffect(() => {
    if (!selectedFactor) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedFactor(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedFactor])

  const handleFactorClick = async (item) => {
    const factorName = (item?.name || '').trim() || 'Payments'
    setSelectedFactor(item)
    setDetailData(null)
    setDetailError('')

    if (!leadId) {
      setDetailError('Lead ID not found for factor details.')
      return
    }

    setDetailLoading(true)
    try {
      const res = await fetch('/api/cibil-score/factor-detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          factorName,
          leadId,
          accessToken,
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setDetailError(data?.error || 'Unable to load factor details.')
        return
      }

      setDetailData(data?.detail || null)
    } catch {
      setDetailError('Network error while loading details.')
    } finally {
      setDetailLoading(false)
    }
  }
  const numericScore = Math.max(300, Math.min(900, Number(result?.score) || 300))
  const progress = (numericScore - 300) / 600
  const angleRad = Math.PI * (1 - progress)
  const needleX = 160 + 88 * Math.cos(angleRad)
  const needleY = 165 - 88 * Math.sin(angleRad)
  const scoreMeta = getScoreMeta(numericScore)
  const scoreLabel = result?.scoreText || scoreMeta.label
  const markerLeftPct = Math.min(98, Math.max(2, progress * 100))
  const factors = Array.isArray(result?.source) ? result.source : []

  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 md:p-8'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Equifax Credit Health
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900">
            Your CIBIL Score Report
          </h2>
          {result?.updateText && (
            <p className="mt-1 text-xs text-slate-500">
              Report Date: {result.updateText}
            </p>
          )}
        </div>

        {onDownloadReport && (
          <button
            type="button"
            disabled={downloadingReport}
            onClick={onDownloadReport}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            {downloadingReport ? 'Downloading...' : 'Download Report'}
          </button>
        )}
      </div>

      <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Live Semicircular Gauge Graph */}
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
          <svg
            viewBox="0 0 320 195"
            className="w-full max-w-[300px]"
            role="img"
            aria-label={`CIBIL Score gauge showing ${numericScore} (${scoreLabel})`}
          >
            {/* Track */}
            <path
              d="M 45 165 A 115 115 0 0 1 275 165"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Red: 300-549 */}
            <path
              d="M 45 165 A 115 115 0 0 1 75 88"
              fill="none"
              stroke="#EF4444"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Amber: 550-649 */}
            <path
              d="M 83 80 A 115 115 0 0 1 153 50"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Blue: 650-749 */}
            <path
              d="M 167 50 A 115 115 0 0 1 237 80"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Emerald: 750-900 */}
            <path
              d="M 245 88 A 115 115 0 0 1 275 165"
              fill="none"
              stroke="#10B981"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* Dynamic Needle */}
            <line
              x1="160"
              y1="165"
              x2={needleX}
              y2={needleY}
              stroke="#0F172A"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="160" cy="165" r="9" fill="#0F172A" />
            <circle cx="160" cy="165" r="4" fill="#FFFFFF" />

            <text
              x="45"
              y="189"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#64748B"
            >
              300
            </text>
            <text
              x="275"
              y="189"
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#64748B"
            >
              900
            </text>
          </svg>

          <div className="-mt-2 text-center">
            <p className="text-5xl font-black tracking-tight text-slate-900">
              {numericScore}
            </p>
            <span
              className={`mt-2 inline-flex rounded-full px-4 py-1 text-xs font-bold ${scoreMeta.badgeBg}`}
            >
              {scoreLabel}
            </span>
          </div>

          {/* Horizontal Range Scale */}
          <div className="mt-6 w-full">
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="grid h-full w-full grid-cols-4">
                <div className="bg-red-500" />
                <div className="bg-amber-400" />
                <div className="bg-blue-500" />
                <div className="bg-emerald-500" />
              </div>
              <span
                style={{ left: `${markerLeftPct}%` }}
                className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow"
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-500">
              <span>Poor</span>
              <span>Fair</span>
              <span>Good</span>
              <span>Excellent</span>
            </div>
          </div>
        </div>

        {/* Right: Credit Factors Bar Graph */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              Key Credit Factors
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Live Equifax Breakdown
            </span>
          </div>

          <div className="space-y-3.5">
            {factors.map((item) => {
              const barPct = getFactorBarPercent(item)
              const barColor = item.color || '#2563EB'

              return (
                <button
                  key={item.header || item.name}
                  type="button"
                  onClick={() => handleFactorClick(item)}
                  className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {item.header}
                      </p>
                      {item.label && (
                        <p className="text-xs text-slate-500">{item.label}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5">
                      {item.impacts && (
                        <span
                          style={
                            item.bg_color
                              ? {
                                  backgroundColor: item.bg_color,
                                  color: item.color || '#0F172A',
                                }
                              : undefined
                          }
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        >
                          {item.impacts}
                        </span>
                      )}
                      <span className="text-base font-black text-slate-900">
                        {item.value}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">
                        ›
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${barPct}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {selectedFactor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="factor-detail-title"
          onClick={() => setSelectedFactor(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedFactor(null)}
              aria-label="Close factor details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              ×
            </button>

            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              {selectedFactor.impacts || 'Credit Factor'}
            </p>
            <h3
              id="factor-detail-title"
              className="mt-1 pr-10 text-2xl font-bold text-slate-900"
            >
              {detailData?.score_perks_text || selectedFactor.header}
            </h3>

            {detailLoading ? (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
                Loading details...
              </div>
            ) : detailError ? (
              <p role="alert" className="mt-6 text-sm font-medium text-red-600">
                {detailError}
              </p>
            ) : detailData ? (
              <div className="mt-5 space-y-5">
                <div
                  style={
                    detailData.bg_color
                      ? { backgroundColor: detailData.bg_color }
                      : undefined
                  }
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                >
                  <div>
                    {detailData.text1 && (
                      <p className="font-bold text-slate-900">
                        {detailData.text1}
                      </p>
                    )}
                    {detailData.text2 && (
                      <p className="mt-0.5 text-sm text-slate-700">
                        {detailData.text2}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {detailData.payment_on_time && detailData.total_payment && (
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-bold text-slate-900 shadow-xs">
                        {detailData.payment_on_time} / {detailData.total_payment}{' '}
                        On-Time
                      </span>
                    )}
                    {detailData.age_of_account && (
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-bold text-slate-900 shadow-xs">
                        {detailData.age_of_account}
                      </span>
                    )}
                    {detailData.total_active_account !== undefined && (
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-bold text-slate-900 shadow-xs">
                        {detailData.total_active_account} Active Accounts
                      </span>
                    )}
                    {detailData.total_account_enquiry !== undefined && (
                      <span className="rounded-full bg-white px-3.5 py-1 text-sm font-bold text-slate-900 shadow-xs">
                        {detailData.total_account_enquiry} Enquiries
                      </span>
                    )}
                    {detailData.score_perks_value && (
                      <span
                        style={
                          detailData.color
                            ? { color: detailData.color }
                            : undefined
                        }
                        className="rounded-full bg-white px-3.5 py-1 text-sm font-bold shadow-xs"
                      >
                        {detailData.score_perks_value}
                      </span>
                    )}
                  </div>
                </div>

                {(detailData.limit_utilized !== undefined ||
                  detailData.total_credit_limit !== undefined) && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {detailData.total_credit_limit !== undefined && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Total Credit Limit
                        </p>
                        <p className="mt-1 text-2xl font-black text-slate-900">
                          ₹
                          {Number(
                            detailData.total_credit_limit
                          ).toLocaleString('en-IN')}
                        </p>
                      </div>
                    )}
                    {detailData.limit_utilized !== undefined && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Limit Utilized
                        </p>
                        <p
                          style={
                            detailData.color
                              ? { color: detailData.color }
                              : undefined
                          }
                          className="mt-1 text-2xl font-black text-slate-900"
                        >
                          {detailData.limit_utilized}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {Array.isArray(detailData.accounts) &&
                  detailData.accounts.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-wide text-slate-700">
                        Account Breakdown ({detailData.accounts.length})
                      </h4>
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                          <thead className="bg-slate-100 text-slate-900">
                            <tr>
                              <th className="px-4 py-3 font-semibold">Bank / Lender</th>
                              <th className="px-4 py-3 font-semibold">Account Type</th>
                              <th className="px-4 py-3 font-semibold">Account / Card No</th>
                              <th className="px-4 py-3 font-semibold">Timely</th>
                              <th className="px-4 py-3 font-semibold">Active</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 text-slate-700">
                            {detailData.accounts.map((acc, idx) => (
                              <tr key={`${acc.card_no || acc.bank_name}-${idx}`}>
                                <td className="px-4 py-3 font-medium text-slate-900">
                                  {acc.bank_name || '—'}
                                </td>
                                <td className="px-4 py-3">
                                  {acc.accType || '—'}
                                </td>
                                <td className="px-4 py-3 font-mono text-xs">
                                  {acc.card_no || '—'}
                                </td>
                                <td className="px-4 py-3 font-semibold text-slate-900">
                                  {acc.timely_payment || '—'}
                                </td>
                                <td className="px-4 py-3">
                                  <span
                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                      acc.status === 'Yes'
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-slate-200 text-slate-700'
                                    }`}
                                  >
                                    {acc.status || '—'}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
              </div>
            ) : (
              <p className="mt-6 text-sm text-slate-600">
                No additional details available for this factor.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
