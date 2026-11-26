import Link from 'next/link'
import InterestRateTool from './InterestRateTool'

export const metadata = {
  title: 'Interest Rate Calculator: Loan APR & Simple/Compound Interest | FinSack',
  description:
    'Calculate the effective annual interest rate on your loan from your monthly EMI, or compare simple and compound interest with FinSack.',
  keywords: [
    'interest rate calculator',
    'loan interest rate calculator',
    'EMI to interest rate',
    'compound interest calculator',
    'simple interest calculator',
  ],
  openGraph: {
    title: 'Interest Rate Calculator | FinSack',
    description:
      'Find your effective annual loan interest rate from monthly EMI or compare simple and compound interest.',
    type: 'article',
    locale: 'en_IN',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function InterestRateCalculatorPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-28">
      <header className="text-center">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
          Interest Rate Calculator
        </h1>
        <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-700">
          Know the exact annual interest rate behind any loan EMI offer, or
          compare how simple and compound interest grow over time before you
          borrow or invest.
        </p>
      </header>

      <InterestRateTool />

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Reducing balance vs flat interest rate
        </h2>
        <p className="mt-4 leading-7 text-slate-700">
          A flat interest rate calculates interest on the entire original loan
          principal throughout the tenure, whereas a reducing balance rate
          calculates interest only on the remaining principal after each monthly
          EMI. Because of this, a seemingly low flat rate can translate into a
          much higher effective reducing balance rate. Using the{' '}
          <strong>EMI to Rate</strong> tab helps reveal the true effective
          annual rate.
        </p>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Simple vs compound interest formulas
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">Simple Interest</h3>
            <p className="mt-2 leading-7 text-slate-700">
              Calculated only on the original principal:{' '}
              <span className="font-medium text-slate-900">
                SI = (P × R × T) ÷ 100
              </span>
              . Often used for short-term loans or basic deposits.
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">Compound Interest</h3>
            <p className="mt-2 leading-7 text-slate-700">
              Calculated on principal plus accumulated interest:{' '}
              <span className="font-medium text-slate-900">
                A = P × (1 + r ÷ n)<sup>n×t</sup>
              </span>
              . More frequent compounding increases total returns or cost.
            </p>
          </li>
        </ul>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          What affects the interest rate you are offered?
        </h2>
        <p className="mt-4 leading-7 text-slate-700">
          Lenders set interest rates based on your credit score, income profile,
          loan type (secured vs unsecured), repayment tenure, and prevailing
          benchmark rates such as the RBI repo rate. Always compare the Annual
          Percentage Rate (APR), processing fees, and prepayment terms across
          lenders before finalizing a loan.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/emi-calculator"
            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Open EMI Calculator
          </Link>
          <Link
            href="/loan-eligibility-calculator"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Check Loan Eligibility
          </Link>
        </div>
      </section>
    </main>
  )
}
