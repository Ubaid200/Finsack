'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  SECURED_CIBIL_BUILDER_STEPS,
  calculateAgeFromDob,
  filterEligibleProducts,
} from '@/lib/cibil-eligibility'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function ProductSuggestionCard({ item }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-lg [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 p-2 [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-800">
            {item.logo ? (
              <Image
                src={item.logo}
                alt={item.title}
                width={96}
                height={64}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-xs font-bold text-slate-500">FinSack</span>
            )}
          </div>

          {item.tag && (
            <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 [html.dark_&]:bg-blue-950/70 [html.dark_&]:text-blue-300">
              {item.tag}
            </span>
          )}
        </div>

        <h4 className="mt-4 text-base font-bold tracking-tight text-slate-900 [html.dark_&]:text-white">
          {item.title}
        </h4>

        {item.matchReason && (
          <p className="mt-1 text-xs font-semibold text-emerald-700 [html.dark_&]:text-emerald-400">
            {item.matchReason}
          </p>
        )}

        {item.subtitle && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 [html.dark_&]:text-slate-300">
            {item.subtitle}
          </p>
        )}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 [html.dark_&]:border-slate-800">
        {item.isExternal ? (
          <a
            href={item.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
          >
            Apply Now
            <span aria-hidden="true">→</span>
          </a>
        ) : (
          <Link
            href={item.applyUrl}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700"
          >
            Apply Now
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  )
}

function LoanEligibilityTool({
  personalLoanProducts = [],
  creditCardProducts = [],
}) {
  const [monthlyIncome, setMonthlyIncome] = useState('50000')
  const [existingEmis, setExistingEmis] = useState('5000')
  const [annualRate, setAnnualRate] = useState('11.5')
  const [tenureYears, setTenureYears] = useState('4')
  const [foirPercent, setFoirPercent] = useState('50')
  const [employmentType, setEmploymentType] = useState('salaried')
  const [ageInput, setAgeInput] = useState('28')
  const [manualCibilScore, setManualCibilScore] = useState('')

  const [savedCibil, setSavedCibil] = useState({
    loaded: false,
    authenticated: false,
    hasScore: false,
    score: null,
    scoreText: '',
    ageFromDob: null,
    name: '',
    location: '',
  })

  useEffect(() => {
    let active = true

    const loadCibilProfile = async () => {
      try {
        const res = await fetch('/api/cibil-score/my-score')
        if (!res.ok) return
        const data = await res.json()
        if (!active) return

        if (data?.registered && data?.equifaxResponse?.data?.score !== undefined) {
          const dobAge = calculateAgeFromDob(data?.profile?.dob)
          const fullName = [data?.profile?.firstName, data?.profile?.lastName]
            .filter(Boolean)
            .join(' ')
          const location = [data?.profile?.city, data?.profile?.state]
            .filter(Boolean)
            .join(', ')

          if (dobAge) {
            setAgeInput(String(dobAge))
          }

          setSavedCibil({
            loaded: true,
            authenticated: Boolean(data?.authenticated),
            hasScore: true,
            score: Number(data.equifaxResponse.data.score),
            scoreText: data.equifaxResponse.data.scoreText || '',
            ageFromDob: dobAge,
            name: fullName,
            location,
          })
        } else {
          setSavedCibil({
            loaded: true,
            authenticated: Boolean(data?.authenticated),
            hasScore: false,
            score: null,
            scoreText: '',
            ageFromDob: null,
            name: '',
            location: '',
          })
        }
      } catch {
        if (active) {
          setSavedCibil((prev) => ({ ...prev, loaded: true }))
        }
      }
    }

    loadCibilProfile()
    window.addEventListener('auth-change', loadCibilProfile)
    return () => {
      active = false
      window.removeEventListener('auth-change', loadCibilProfile)
    }
  }, [])

  const income = Number(monthlyIncome)
  const existing = Number(existingEmis)
  const rate = Number(annualRate)
  const years = Number(tenureYears)
  const foir = Number(foirPercent)
  const effectiveAge = savedCibil.ageFromDob || Number(ageInput)
  const effectiveCibilScore = savedCibil.hasScore
    ? savedCibil.score
    : manualCibilScore.trim() !== ''
      ? Number(manualCibilScore)
      : null

  const isValid =
    monthlyIncome.trim() !== '' &&
    existingEmis.trim() !== '' &&
    annualRate.trim() !== '' &&
    tenureYears.trim() !== '' &&
    foirPercent.trim() !== '' &&
    Number.isFinite(income) &&
    Number.isFinite(existing) &&
    Number.isFinite(rate) &&
    Number.isFinite(years) &&
    Number.isFinite(foir) &&
    Number.isFinite(effectiveAge) &&
    income >= 5000 &&
    existing >= 0 &&
    rate >= 0 &&
    rate <= 50 &&
    years >= 1 &&
    years <= 30 &&
    foir >= 20 &&
    foir <= 75

  let maxPermittedEmi = 0
  let availableEmi = 0
  let eligibleLoanAmount = 0
  let totalRepayment = 0
  let totalInterest = 0

  if (isValid) {
    maxPermittedEmi = income * (foir / 100)
    availableEmi = Math.max(0, maxPermittedEmi - existing)

    if (availableEmi > 0) {
      const months = years * 12
      const monthlyRate = rate / 12 / 100
      eligibleLoanAmount =
        monthlyRate === 0
          ? availableEmi * months
          : (availableEmi * ((1 + monthlyRate) ** months - 1)) /
            (monthlyRate * (1 + monthlyRate) ** months)
      totalRepayment = availableEmi * months
      totalInterest = Math.max(0, totalRepayment - eligibleLoanAmount)
    }
  }

  const availableShare =
    isValid && maxPermittedEmi > 0
      ? Math.min(100, (availableEmi / maxPermittedEmi) * 100)
      : 0
  const existingShare =
    isValid && maxPermittedEmi > 0 ? Math.max(0, 100 - availableShare) : 0

  const filteredSuggestions = isValid
    ? filterEligibleProducts({
        monthlyIncome: income,
        availableEmi,
        eligibleLoanAmount,
        employmentType,
        age: effectiveAge,
        cibilScore: effectiveCibilScore,
        personalLoanProducts,
        creditCardProducts,
      })
    : null

  return (
    <div className="mt-10 space-y-10">
      <section
        aria-labelledby="loan-eligibility-tool-title"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2
              id="loan-eligibility-tool-title"
              className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl [html.dark_&]:text-white"
            >
              Estimate your Personal Loan &amp; Credit Card eligibility
            </h2>
            <p className="mt-2 leading-7 text-slate-700 [html.dark_&]:text-slate-300">
              Apni income, employment aur existing EMIs daalein — aapka saved CIBIL score data automatically use hoga.
            </p>
          </div>

          {savedCibil.hasScore ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left [html.dark_&]:border-emerald-800/60 [html.dark_&]:bg-emerald-950/50">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 [html.dark_&]:text-emerald-300">
                Auto-Synced from CIBIL Profile
              </p>
              <p className="mt-0.5 text-sm font-bold text-slate-900 [html.dark_&]:text-white">
                CIBIL Score: {savedCibil.score}{' '}
                {savedCibil.scoreText ? `(${savedCibil.scoreText})` : ''}
                {savedCibil.ageFromDob ? ` • Age: ${savedCibil.ageFromDob} yrs` : ''}
              </p>
              {(savedCibil.name || savedCibil.location) && (
                <p className="text-xs text-slate-600 [html.dark_&]:text-slate-300">
                  {[savedCibil.name, savedCibil.location].filter(Boolean).join(' • ')}
                </p>
              )}
            </div>
          ) : (
            <Link
              href="/cibil-score"
              className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 [html.dark_&]:border-blue-800/60 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300"
            >
              Check Free CIBIL Score to Auto-Fill →
            </Link>
          )}
        </div>

        <div className="mt-7 grid gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="eligibility-employment"
                  className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
                >
                  Employment type
                </label>
                <select
                  id="eligibility-employment"
                  value={employmentType}
                  onChange={(event) => setEmploymentType(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="salaried">Salaried</option>
                  <option value="self-employed">Self-Employed / Business</option>
                </select>
              </div>

              {savedCibil.ageFromDob ? (
                <div>
                  <label className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200">
                    Age (from CIBIL DOB)
                  </label>
                  <input
                    type="text"
                    readOnly
                    disabled
                    value={`${savedCibil.ageFromDob} years (Auto-loaded)`}
                    className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="eligibility-age"
                    className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
                  >
                    Age (years)
                  </label>
                  <input
                    id="eligibility-age"
                    type="number"
                    min="18"
                    max="75"
                    value={ageInput}
                    onChange={(event) => setAgeInput(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              )}
            </div>

            {!savedCibil.hasScore && (
              <div>
                <label
                  htmlFor="eligibility-cibil"
                  className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
                >
                  CIBIL Score (optional — leave blank if no CIBIL history)
                </label>
                <input
                  id="eligibility-cibil"
                  type="number"
                  min="300"
                  max="900"
                  placeholder="e.g. 750 (or leave empty if no CIBIL score)"
                  value={manualCibilScore}
                  onChange={(event) => setManualCibilScore(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="eligibility-income"
                className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
              >
                Net monthly income (₹)
              </label>
              <input
                id="eligibility-income"
                type="number"
                min="5000"
                step="1000"
                value={monthlyIncome}
                onChange={(event) => setMonthlyIncome(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="eligibility-existing-emis"
                className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
              >
                Existing monthly EMIs (₹)
              </label>
              <input
                id="eligibility-existing-emis"
                type="number"
                min="0"
                step="500"
                value={existingEmis}
                onChange={(event) => setExistingEmis(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="eligibility-rate"
                  className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
                >
                  Interest rate (% p.a.)
                </label>
                <input
                  id="eligibility-rate"
                  type="number"
                  min="0"
                  max="50"
                  step="0.1"
                  value={annualRate}
                  onChange={(event) => setAnnualRate(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="eligibility-tenure"
                  className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
                >
                  Loan tenure (years)
                </label>
                <input
                  id="eligibility-tenure"
                  type="number"
                  min="1"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(event) => setTenureYears(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="eligibility-foir"
                className="mb-2 block font-medium text-slate-800 [html.dark_&]:text-slate-200"
              >
                Lender FOIR / EMI-to-income cap ({foirPercent}%)
              </label>
              <input
                id="eligibility-foir"
                type="range"
                min="25"
                max="65"
                step="5"
                value={foirPercent}
                onChange={(event) => setFoirPercent(event.target.value)}
                className="w-full accent-blue-600"
              />
              <p className="mt-1 text-xs text-slate-500 [html.dark_&]:text-slate-400">
                Most lenders allow total EMIs between 45% and 55% of net monthly income.
              </p>
            </div>

            {!isValid && (
              <p role="alert" className="text-sm text-red-700">
                Enter a monthly income of at least ₹5,000, non-negative existing
                EMIs, an interest rate from 0 to 50%, and a tenure from 1 to 30
                years.
              </p>
            )}
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl bg-slate-50 p-5 md:p-6 [html.dark_&]:bg-slate-800/60"
          >
            <p className="text-sm font-medium text-slate-600 [html.dark_&]:text-slate-300">
              Estimated eligible loan amount
            </p>
            <p className="mt-1 text-3xl font-black text-blue-700 [html.dark_&]:text-blue-400">
              {isValid ? currencyFormatter.format(eligibleLoanAmount) : '—'}
            </p>

            {isValid && availableEmi === 0 && (
              <p className="mt-2 text-sm text-amber-700 [html.dark_&]:text-amber-300">
                Your existing EMIs meet or exceed the {foirPercent}% EMI-to-income
                threshold. Reducing existing obligations or extending tenure may
                help improve eligibility.
              </p>
            )}

            <dl className="mt-6 space-y-3">
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600 [html.dark_&]:text-slate-300">
                  Max total EMI allowed ({foir}%)
                </dt>
                <dd className="font-semibold text-slate-900 [html.dark_&]:text-white">
                  {isValid ? currencyFormatter.format(maxPermittedEmi) : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600 [html.dark_&]:text-slate-300">
                  Available EMI for new loan
                </dt>
                <dd className="font-semibold text-slate-900 [html.dark_&]:text-white">
                  {isValid ? currencyFormatter.format(availableEmi) : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600 [html.dark_&]:text-slate-300">
                  Estimated total interest
                </dt>
                <dd className="font-semibold text-slate-900 [html.dark_&]:text-white">
                  {isValid ? currencyFormatter.format(totalInterest) : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 text-sm [html.dark_&]:border-slate-700">
                <dt className="font-medium text-slate-700 [html.dark_&]:text-slate-200">
                  Estimated total repayment
                </dt>
                <dd className="font-bold text-slate-900 [html.dark_&]:text-white">
                  {isValid ? currencyFormatter.format(totalRepayment) : '—'}
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <h3 className="font-semibold text-slate-900 [html.dark_&]:text-white">
                Permitted EMI capacity usage
              </h3>
              <div
                role="img"
                aria-label={
                  isValid
                    ? `EMI capacity: ${availableShare.toFixed(1)}% available for new loan and ${existingShare.toFixed(1)}% used by existing EMIs`
                    : 'EMI capacity bar will appear when valid details are entered'
                }
                className="mt-3 flex h-7 overflow-hidden rounded-full bg-slate-200 [html.dark_&]:bg-slate-700"
              >
                {isValid && (
                  <>
                    <div
                      className="bg-blue-600 transition-[width]"
                      style={{ width: `${availableShare}%` }}
                    />
                    <div
                      className="bg-amber-400 transition-[width]"
                      style={{ width: `${existingShare}%` }}
                    />
                  </>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700 [html.dark_&]:text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-sm bg-blue-600"
                  />
                  Available EMI {isValid ? `(${availableShare.toFixed(1)}%)` : ''}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-sm bg-amber-400"
                  />
                  Existing EMIs {isValid ? `(${existingShare.toFixed(1)}%)` : ''}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Personal Loan & Credit Card Recommendations */}
      {filteredSuggestions && (
        <section
          aria-label="Filtered personal loan and credit card suggestions"
          className="space-y-8"
        >
          {/* Personal Loan Suggestions */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300">
                  Filtered Personal Loans
                </span>
                <h3 className="mt-2 text-xl font-black tracking-tight text-slate-900 md:text-2xl [html.dark_&]:text-white">
                  Recommended Personal Loans to Apply
                </h3>
              </div>
              <Link
                href="/loan/personal-loan"
                className="text-xs font-semibold text-blue-600 hover:underline [html.dark_&]:text-blue-400"
              >
                Explore All Personal Loans →
              </Link>
            </div>

            {filteredSuggestions.matchedLoans.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSuggestions.matchedLoans.map((loan) => (
                  <ProductSuggestionCard key={loan.id} item={loan} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm text-amber-900 [html.dark_&]:border-amber-800/60 [html.dark_&]:bg-amber-950/40 [html.dark_&]:text-amber-200">
                {filteredSuggestions.loanStatusMessage}
              </div>
            )}
          </div>

          {/* Credit Card Suggestions from the SAME data */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 [html.dark_&]:bg-emerald-950/60 [html.dark_&]:text-emerald-300">
                  Same Profile Match
                </span>
                <h3 className="mt-2 text-xl font-black tracking-tight text-slate-900 md:text-2xl [html.dark_&]:text-white">
                  {filteredSuggestions.showSecuredCards
                    ? 'Recommended Secured Credit Cards (To Build Your CIBIL Score)'
                    : 'Recommended Credit Cards for Your Profile'}
                </h3>
              </div>
              <Link
                href="/product/credit-card"
                className="text-xs font-semibold text-blue-600 hover:underline [html.dark_&]:text-blue-400"
              >
                Explore All Credit Cards →
              </Link>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                filteredSuggestions.matchedCards.length === 2
                  ? 'md:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredSuggestions.matchedCards.map((card) => (
                <ProductSuggestionCard key={card.id} item={card} />
              ))}
            </div>
          </div>

          {/* Secured CIBIL Builder Guide if no/low CIBIL score */}
          {filteredSuggestions.showSecuredCards && (
            <div className="rounded-3xl border border-emerald-200/80 bg-linear-to-br from-emerald-50/70 via-white to-teal-50/60 p-6 shadow-xs md:p-8 [html.dark_&]:border-emerald-900/60 [html.dark_&]:from-emerald-950/30 [html.dark_&]:via-slate-900 [html.dark_&]:to-slate-900">
              <h3 className="text-xl font-black tracking-tight text-slate-900 md:text-2xl [html.dark_&]:text-white">
                Secured Credit Card se apna CIBIL Score kaise generate karein?
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SECURED_CIBIL_BUILDER_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-emerald-200/70 bg-white/90 p-4 [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900/90"
                  >
                    <span className="inline-flex rounded-lg bg-emerald-600/10 px-2.5 py-1 text-xs font-black text-emerald-700 [html.dark_&]:bg-emerald-500/20 [html.dark_&]:text-emerald-300">
                      Step {item.step}
                    </span>
                    <h4 className="mt-2 text-sm font-bold text-slate-900 [html.dark_&]:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 [html.dark_&]:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-300/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center [html.dark_&]:border-emerald-800/60 [html.dark_&]:bg-slate-900">
                <div>
                  <p className="text-base font-extrabold text-slate-900 [html.dark_&]:text-white">
                    Build Your CIBIL Score with Only ₹2,000 Deposit &amp; Get a Secured Credit Card
                  </p>
                  <p className="mt-1 text-xs text-slate-600 [html.dark_&]:text-slate-300">
                    No credit history required • Instant FD-backed approval • Earn FD interest while building your score
                  </p>
                </div>
                <Link
                  href="/product/credit-card#unsecured-credit-cards"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  Apply Now
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

export default LoanEligibilityTool
