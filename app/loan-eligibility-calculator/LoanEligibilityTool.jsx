'use client'

import { useState } from 'react'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function LoanEligibilityTool() {
  const [monthlyIncome, setMonthlyIncome] = useState('75000')
  const [existingEmis, setExistingEmis] = useState('10000')
  const [annualRate, setAnnualRate] = useState('9.5')
  const [tenureYears, setTenureYears] = useState('15')
  const [foirPercent, setFoirPercent] = useState('50')

  const income = Number(monthlyIncome)
  const existing = Number(existingEmis)
  const rate = Number(annualRate)
  const years = Number(tenureYears)
  const foir = Number(foirPercent)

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

  return (
    <section
      aria-labelledby="loan-eligibility-tool-title"
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      <h2
        id="loan-eligibility-tool-title"
        className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
      >
        Estimate your loan eligibility
      </h2>
      <p className="mt-2 leading-7 text-slate-700">
        Enter your net monthly income, existing EMIs, interest rate, and tenure
        to estimate how much loan you may qualify for.
      </p>

      <div className="mt-7 grid gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="eligibility-income"
              className="mb-2 block font-medium text-slate-800"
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
              className="mb-2 block font-medium text-slate-800"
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
                className="mb-2 block font-medium text-slate-800"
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
                className="mb-2 block font-medium text-slate-800"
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
              className="mb-2 block font-medium text-slate-800"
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
            <p className="mt-1 text-xs text-slate-500">
              Most lenders allow total EMIs between 45% and 55% of net monthly
              income.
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
          className="rounded-xl bg-slate-50 p-5 md:p-6"
        >
          <p className="text-sm font-medium text-slate-600">
            Estimated eligible loan amount
          </p>
          <p className="mt-1 text-3xl font-black text-blue-700">
            {isValid ? currencyFormatter.format(eligibleLoanAmount) : '—'}
          </p>

          {isValid && availableEmi === 0 && (
            <p className="mt-2 text-sm text-amber-700">
              Your existing EMIs meet or exceed the {foirPercent}% EMI-to-income
              threshold. Reducing existing obligations or extending tenure may
              help improve eligibility.
            </p>
          )}

          <dl className="mt-6 space-y-3">
            <div className="flex justify-between gap-4 text-sm">
              <dt className="text-slate-600">Max total EMI allowed ({foir}%)</dt>
              <dd className="font-semibold text-slate-900">
                {isValid ? currencyFormatter.format(maxPermittedEmi) : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <dt className="text-slate-600">Available EMI for new loan</dt>
              <dd className="font-semibold text-slate-900">
                {isValid ? currencyFormatter.format(availableEmi) : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <dt className="text-slate-600">Estimated total interest</dt>
              <dd className="font-semibold text-slate-900">
                {isValid ? currencyFormatter.format(totalInterest) : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 text-sm">
              <dt className="font-medium text-slate-700">
                Estimated total repayment
              </dt>
              <dd className="font-bold text-slate-900">
                {isValid ? currencyFormatter.format(totalRepayment) : '—'}
              </dd>
            </div>
          </dl>

          <div className="mt-7">
            <h3 className="font-semibold text-slate-900">
              Permitted EMI capacity usage
            </h3>
            <div
              role="img"
              aria-label={
                isValid
                  ? `EMI capacity: ${availableShare.toFixed(1)}% available for new loan and ${existingShare.toFixed(1)}% used by existing EMIs`
                  : 'EMI capacity bar will appear when valid details are entered'
              }
              className="mt-3 flex h-7 overflow-hidden rounded-full bg-slate-200"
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
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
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
  )
}

export default LoanEligibilityTool
