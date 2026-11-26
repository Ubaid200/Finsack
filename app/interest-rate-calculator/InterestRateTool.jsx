'use client'

import { useState } from 'react'

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

function solveAnnualInterestRate(principal, monthlyEmi, months) {
  if (principal <= 0 || monthlyEmi <= 0 || months <= 0) return null
  if (monthlyEmi * months < principal) return null
  if (Math.abs(monthlyEmi * months - principal) < 1e-6) return 0

  let low = 0
  let high = 2 // 200% monthly rate upper bound
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2
    const factor = (1 + mid) ** months
    const estimatedEmi = (principal * mid * factor) / (factor - 1)
    if (estimatedEmi > monthlyEmi) {
      high = mid
    } else {
      low = mid
    }
  }
  return ((low + high) / 2) * 12 * 100
}

function InterestRateTool() {
  const [mode, setMode] = useState('loan-rate')

  // Mode 1: Loan Interest Rate Finder
  const [loanPrincipal, setLoanPrincipal] = useState('500000')
  const [monthlyEmiInput, setMonthlyEmiInput] = useState('11000')
  const [loanTenureYears, setLoanTenureYears] = useState('5')

  // Mode 2: Simple vs Compound Interest
  const [investmentPrincipal, setInvestmentPrincipal] = useState('100000')
  const [annualRateInput, setAnnualRateInput] = useState('10')
  const [timeYears, setTimeYears] = useState('5')
  const [compoundingPerYear, setCompoundingPerYear] = useState('1')

  // Calculations for Mode 1
  const pLoan = Number(loanPrincipal)
  const emi = Number(monthlyEmiInput)
  const yearsLoan = Number(loanTenureYears)
  const monthsLoan = yearsLoan * 12
  const isLoanInputValid =
    loanPrincipal.trim() !== '' &&
    monthlyEmiInput.trim() !== '' &&
    loanTenureYears.trim() !== '' &&
    Number.isFinite(pLoan) &&
    Number.isFinite(emi) &&
    Number.isFinite(yearsLoan) &&
    pLoan >= 1000 &&
    emi > 0 &&
    yearsLoan >= 1 &&
    yearsLoan <= 30

  const effectiveAnnualRate = isLoanInputValid
    ? solveAnnualInterestRate(pLoan, emi, monthsLoan)
    : null
  const isLoanRateSolvable = effectiveAnnualRate !== null
  const totalLoanPayment = isLoanRateSolvable ? emi * monthsLoan : 0
  const totalLoanInterest = isLoanRateSolvable
    ? Math.max(0, totalLoanPayment - pLoan)
    : 0
  const loanPrincipalShare =
    isLoanRateSolvable && totalLoanPayment > 0
      ? (pLoan / totalLoanPayment) * 100
      : 0
  const loanInterestShare =
    isLoanRateSolvable && totalLoanPayment > 0
      ? 100 - loanPrincipalShare
      : 0

  // Calculations for Mode 2
  const pInv = Number(investmentPrincipal)
  const rInv = Number(annualRateInput)
  const tInv = Number(timeYears)
  const nComp = Number(compoundingPerYear)
  const isInterestValid =
    investmentPrincipal.trim() !== '' &&
    annualRateInput.trim() !== '' &&
    timeYears.trim() !== '' &&
    Number.isFinite(pInv) &&
    Number.isFinite(rInv) &&
    Number.isFinite(tInv) &&
    Number.isFinite(nComp) &&
    pInv >= 100 &&
    rInv >= 0 &&
    rInv <= 100 &&
    tInv >= 1 &&
    tInv <= 50 &&
    nComp >= 1

  const simpleInterest = isInterestValid ? (pInv * rInv * tInv) / 100 : 0
  const simpleTotal = isInterestValid ? pInv + simpleInterest : 0
  const compoundTotal = isInterestValid
    ? pInv * (1 + rInv / 100 / nComp) ** (nComp * tInv)
    : 0
  const compoundInterest = isInterestValid ? compoundTotal - pInv : 0

  return (
    <section
      aria-labelledby="interest-rate-tool-title"
      className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="interest-rate-tool-title"
            className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
          >
            Calculate interest rate & total cost
          </h2>
          <p className="mt-1 leading-7 text-slate-700">
            Find your loan’s effective annual rate from EMI or compare simple
            and compound interest.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Interest rate calculation mode"
          className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'loan-rate'}
            onClick={() => setMode('loan-rate')}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === 'loan-rate'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            EMI to Rate
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'simple-compound'}
            onClick={() => setMode('simple-compound')}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              mode === 'simple-compound'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Simple vs Compound
          </button>
        </div>
      </div>

      {mode === 'loan-rate' ? (
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="rate-loan-amount"
                className="mb-2 block font-medium text-slate-800"
              >
                Loan amount (₹)
              </label>
              <input
                id="rate-loan-amount"
                type="number"
                min="1000"
                step="1000"
                value={loanPrincipal}
                onChange={(event) => setLoanPrincipal(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="rate-monthly-emi"
                className="mb-2 block font-medium text-slate-800"
              >
                Monthly EMI (₹)
              </label>
              <input
                id="rate-monthly-emi"
                type="number"
                min="1"
                step="100"
                value={monthlyEmiInput}
                onChange={(event) => setMonthlyEmiInput(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="rate-tenure-years"
                className="mb-2 block font-medium text-slate-800"
              >
                Loan tenure (years)
              </label>
              <input
                id="rate-tenure-years"
                type="number"
                min="1"
                max="30"
                step="1"
                value={loanTenureYears}
                onChange={(event) => setLoanTenureYears(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {(!isLoanInputValid || !isLoanRateSolvable) && (
              <p role="alert" className="text-sm text-red-700">
                {!isLoanInputValid
                  ? 'Enter a loan amount of at least ₹1,000, a positive monthly EMI, and a tenure from 1 to 30 years.'
                  : 'Total EMIs over the selected tenure must be at least equal to the loan principal.'}
              </p>
            )}
          </div>

          <div
            aria-live="polite"
            className="rounded-xl bg-slate-50 p-5 md:p-6"
          >
            <p className="text-sm font-medium text-slate-600">
              Effective annual interest rate
            </p>
            <p className="mt-1 text-3xl font-black text-blue-700">
              {isLoanRateSolvable
                ? `${effectiveAnnualRate.toFixed(2)}% p.a.`
                : '—'}
            </p>

            <dl className="mt-6 space-y-3">
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600">Principal amount</dt>
                <dd className="font-semibold text-slate-900">
                  {isLoanRateSolvable ? currencyFormatter.format(pLoan) : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600">Total interest payable</dt>
                <dd className="font-semibold text-slate-900">
                  {isLoanRateSolvable
                    ? currencyFormatter.format(totalLoanInterest)
                    : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 text-sm">
                <dt className="font-medium text-slate-700">Total repayment</dt>
                <dd className="font-bold text-slate-900">
                  {isLoanRateSolvable
                    ? currencyFormatter.format(totalLoanPayment)
                    : '—'}
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <h3 className="font-semibold text-slate-900">
                Principal vs interest share
              </h3>
              <div
                role="img"
                aria-label={
                  isLoanRateSolvable
                    ? `Breakdown: ${loanPrincipalShare.toFixed(1)}% principal and ${loanInterestShare.toFixed(1)}% interest`
                    : 'Breakdown will appear when valid loan details are entered'
                }
                className="mt-3 flex h-7 overflow-hidden rounded-full bg-slate-200"
              >
                {isLoanRateSolvable && (
                  <>
                    <div
                      className="bg-blue-600 transition-[width]"
                      style={{ width: `${loanPrincipalShare}%` }}
                    />
                    <div
                      className="bg-amber-400 transition-[width]"
                      style={{ width: `${loanInterestShare}%` }}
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
                  Principal{' '}
                  {isLoanRateSolvable
                    ? `(${loanPrincipalShare.toFixed(1)}%)`
                    : ''}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-sm bg-amber-400"
                  />
                  Interest{' '}
                  {isLoanRateSolvable
                    ? `(${loanInterestShare.toFixed(1)}%)`
                    : ''}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <label
                htmlFor="interest-principal"
                className="mb-2 block font-medium text-slate-800"
              >
                Principal amount (₹)
              </label>
              <input
                id="interest-principal"
                type="number"
                min="100"
                step="500"
                value={investmentPrincipal}
                onChange={(event) => setInvestmentPrincipal(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="interest-annual-rate"
                  className="mb-2 block font-medium text-slate-800"
                >
                  Annual rate (%)
                </label>
                <input
                  id="interest-annual-rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={annualRateInput}
                  onChange={(event) => setAnnualRateInput(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="interest-time-years"
                  className="mb-2 block font-medium text-slate-800"
                >
                  Time period (years)
                </label>
                <input
                  id="interest-time-years"
                  type="number"
                  min="1"
                  max="50"
                  step="1"
                  value={timeYears}
                  onChange={(event) => setTimeYears(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="interest-compounding"
                className="mb-2 block font-medium text-slate-800"
              >
                Compounding frequency
              </label>
              <select
                id="interest-compounding"
                value={compoundingPerYear}
                onChange={(event) => setCompoundingPerYear(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="1">Yearly (1x / year)</option>
                <option value="2">Half-Yearly (2x / year)</option>
                <option value="4">Quarterly (4x / year)</option>
                <option value="12">Monthly (12x / year)</option>
              </select>
            </div>

            {!isInterestValid && (
              <p role="alert" className="text-sm text-red-700">
                Enter a principal of at least ₹100, a rate from 0 to 100%, and a
                time period from 1 to 50 years.
              </p>
            )}
          </div>

          <div
            aria-live="polite"
            className="rounded-xl bg-slate-50 p-5 md:p-6"
          >
            <p className="text-sm font-medium text-slate-600">
              Compound interest earned
            </p>
            <p className="mt-1 text-3xl font-black text-blue-700">
              {isInterestValid
                ? currencyFormatter.format(compoundInterest)
                : '—'}
            </p>

            <dl className="mt-6 space-y-3">
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600">Compound total value</dt>
                <dd className="font-semibold text-slate-900">
                  {isInterestValid
                    ? currencyFormatter.format(compoundTotal)
                    : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600">Simple interest earned</dt>
                <dd className="font-semibold text-slate-900">
                  {isInterestValid
                    ? currencyFormatter.format(simpleInterest)
                    : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-600">Simple total value</dt>
                <dd className="font-semibold text-slate-900">
                  {isInterestValid
                    ? currencyFormatter.format(simpleTotal)
                    : '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-200 pt-3 text-sm">
                <dt className="font-medium text-slate-700">
                  Extra earned via compounding
                </dt>
                <dd className="font-bold text-slate-900">
                  {isInterestValid
                    ? currencyFormatter.format(
                        Math.max(0, compoundInterest - simpleInterest)
                      )
                    : '—'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  )
}

export default InterestRateTool
