import Link from 'next/link'
import LoanEligibilityTool from './LoanEligibilityTool'

export const metadata = {
  title: 'Loan Eligibility Calculator: Check How Much You Can Borrow | FinSack',
  description:
    'Estimate your loan eligibility based on monthly income, existing EMIs, interest rate, and tenure. Learn how lenders assess FOIR and how to boost eligibility.',
  keywords: [
    'loan eligibility calculator',
    'home loan eligibility',
    'personal loan eligibility',
    'FOIR calculator',
    'how much loan can I get',
  ],
  openGraph: {
    title: 'Loan Eligibility Calculator | FinSack',
    description:
      'Estimate how much loan you may qualify for based on income, existing EMIs, interest rate, and repayment tenure.',
    type: 'article',
    locale: 'en_IN',
  },
  robots: {
    index: true,
    follow: true,
  },
}

async function fetchCategoryProducts(categoryId) {
  try {
    const res = await fetch(
      `https://leadapi.banksathi.com/api/leadapi/getProductByCategory?productCategoryId=${categoryId}`,
      {
        method: 'GET',
        headers: {
          H: 'ZXhpTFpEWk5SYVZaREQ5V29lS1FEdUNMWEVOU0psVnpTc0xiZVExT1ZWRT0=',
        },
        next: { revalidate: 3600 },
      }
    )
    if (!res.ok) return []
    const json = await res.json()
    return Array.isArray(json?.data?.catProducts?.cardData)
      ? json.data.catProducts.cardData
      : []
  } catch {
    return []
  }
}

export default async function LoanEligibilityCalculatorPage() {
  const [personalLoanProducts, creditCardProducts] = await Promise.all([
    fetchCategoryProducts(4),
    fetchCategoryProducts(3),
  ])

  return (
    <main className="mx-auto max-w-5xl px-6 pb-16 pt-28">
      <header className="text-center">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
          Loan Eligibility Calculator
        </h1>
        <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-700">
          Estimate the maximum loan amount you may qualify for based on your
          monthly income, existing EMI commitments, interest rate, and repayment
          tenure before submitting a loan application.
        </p>
      </header>

      <LoanEligibilityTool
        personalLoanProducts={personalLoanProducts}
        creditCardProducts={creditCardProducts}
      />

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          How lenders calculate loan eligibility
        </h2>
        <p className="mt-4 leading-7 text-slate-700">
          Banks and NBFCs commonly assess your Fixed Obligation to Income Ratio
          (FOIR)—the share of your net monthly income going toward existing EMIs
          and fixed obligations. Most lenders cap total monthly EMIs around
          45%–55% of net income. The remaining EMI capacity, combined with the
          applicable interest rate and chosen tenure, determines your indicative
          maximum loan amount.
        </p>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Key factors that influence your eligibility
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Monthly income & stability
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              Higher disposable income and stable employment or business vintage
              increase lender confidence and borrowing capacity.
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Existing EMIs & credit dues
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              Ongoing car loans, personal loans, or high credit card balances
              reduce the EMI room available for a new loan.
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              CIBIL & credit history
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              A strong credit score (750+) supports faster approvals, higher
              FOIR flexibility, and more competitive interest rates.
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900">
              Age & repayment tenure
            </h3>
            <p className="mt-2 leading-7 text-slate-700">
              Longer eligible tenures reduce the monthly EMI per lakh, helping
              increase the maximum loan amount you can service.
            </p>
          </li>
        </ul>
      </section>

      <section className="pt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          Ways to improve your loan eligibility
        </h2>
        <p className="mt-4 leading-7 text-slate-700">
          Closing small existing loans, paying down revolving credit card dues,
          adding an earning co-applicant (for home loans or LAP), selecting a
          slightly longer repayment tenure, and maintaining a strong CIBIL score
          can all improve your eligible loan limit. Actual sanction amounts
          depend on each lender’s internal policy and verification.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/emi-calculator"
            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Open EMI Calculator
          </Link>
          <Link
            href="/cibil-score"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Learn About CIBIL Score
          </Link>
        </div>
      </section>
    </main>
  )
}
