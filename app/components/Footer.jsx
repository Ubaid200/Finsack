import Link from 'next/link'

const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Careers', href: '/careers' },
      { label: 'Our Partners', href: '/partners' },
    ],
  },
  {
    title: 'Loan Products',
    links: [
      { label: 'Personal Loan', href: '/products/personal-loans' },
      { label: 'Home Loan', href: '/products/home-loans' },
      { label: 'Business Loan', href: '/products/business-loans' },
      { label: 'Loan Against Property', href: '/products/loan-against-property' },
      { label: 'Gold Loan', href: '/products/gold-loan' },
    ],
  },
  {
    title: 'Financial Tools',
    links: [
      { label: 'EMI Calculator', href: '/emi-calculator' },
      { label: 'CIBIL Score', href: '/cibil-score' },
      { label: 'Loan Eligibility Calculator', href: '/loan-eligibility-calculator' },
      { label: 'Interest Rate Calculator', href: '/interest-rate-calculator' },
    ],
  },
  {
    title: 'Insurance',
    links: [
      { label: 'Vehicle Insurance', href: '/insurance/vehicle' },
      { label: 'Life Insurance', href: '/insurance/life' },
      { label: 'Health Insurance', href: '/insurance/health' },
    ],
  },
]

function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 py-14 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-black tracking-tight text-white">
              Fin<span className="text-blue-400">Sack</span>
            </p>
            <p className="mt-1 max-w-md text-sm text-slate-400">
              Smart financial growth — compare loans, check free CIBIL insights, invest, and insure all in one place.
            </p>
          </div>
          <Link
            href="/cibil-score"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-blue-500 hover:bg-slate-800"
          >
            Check Free CIBIL Score
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerColumns.map((column) => (
            <section key={column.title}>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                {column.title}
              </h2>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 transition hover:text-blue-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-center text-sm text-slate-400 sm:flex-row">
          <p>© 2026 FinSack. All rights reserved.</p>
          <p className="text-xs text-slate-500">Loans • Insurance • Investments • Credit Score</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
