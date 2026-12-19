'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import CibilEligibilitySection from './CibilEligibilitySection'

export default function HomeCibilSuggestions() {
  const [state, setState] = useState({
    loading: true,
    authenticated: false,
    scoreData: null,
  })

  useEffect(() => {
    let active = true

    const loadEligibility = async () => {
      try {
        const res = await fetch('/api/cibil-score/my-score')
        if (!res.ok) return
        const data = await res.json()
        if (!active) return

        setState({
          loading: false,
          authenticated: Boolean(data?.authenticated),
          scoreData:
            data?.registered && data?.equifaxResponse?.data?.score !== undefined
              ? data.equifaxResponse.data
              : null,
        })
      } catch {
        if (active) {
          setState({ loading: false, authenticated: false, scoreData: null })
        }
      }
    }

    loadEligibility()
    window.addEventListener('auth-change', loadEligibility)
    return () => {
      active = false
      window.removeEventListener('auth-change', loadEligibility)
    }
  }, [])

  if (state.loading || !state.authenticated) {
    return null
  }

  return (
    <section
      aria-label="Your personalized CIBIL eligibility and suggestions"
      className="mx-auto max-w-7xl px-6 pt-12 pb-4"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300">
            Personalized For You
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-3xl [html.dark_&]:text-white">
            Your CIBIL Eligibility &amp; Suggestions
          </h2>
        </div>

        <Link
          href="/cibil-score"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition hover:border-blue-500 hover:text-blue-600 [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-900 [html.dark_&]:text-slate-100"
        >
          {state.scoreData ? 'View Full CIBIL Report' : 'Check Free CIBIL Score'}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <CibilEligibilitySection scoreData={state.scoreData} />
    </section>
  )
}
