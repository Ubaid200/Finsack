import Link from 'next/link'

export default function LoanProductTemplate({
  eyebrow,
  title,
  subtitle,
  applyHref,
  secondaryCta,
  overviewTitle,
  overviewDescription,
  highlightsTitle,
  highlightsSubtitle,
  highlights,
  eligibilityTitle,
  eligibilityItems,
  documentsTitle,
  documentItems,
  checklistTitle,
  checklistItems,
  faqs,
  relatedLoans,
}) {
  return (
    <main className="pt-20">
      <header className="bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100 md:text-xl">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href={applyHref}
              className="rounded-full bg-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-400"
            >
              Apply Now
            </Link>
            <Link
              href={secondaryCta?.href || '/emi-calculator'}
              className="rounded-full border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              {secondaryCta?.label || 'Calculate EMI'}
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-14 md:py-16">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
          {overviewTitle}
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-700">
          {overviewDescription}
        </p>
      </section>

      <section className="bg-slate-50 px-6 py-14 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              {highlightsTitle}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              {highlightsSubtitle}
            </p>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {eligibilityTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {eligibilityItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700"
                  >
                    ✓
                  </span>
                  <span className="leading-6">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {documentsTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {documentItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700"
                  >
                    •
                  </span>
                  <span className="leading-6">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-14 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
            {checklistTitle}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {checklistItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:py-16">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-2 leading-7 text-slate-700">{faq.answer}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50/70 p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Plan your loan with clarity
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-700">
            Estimate your monthly EMI, check eligibility, and review lender
            terms before submitting your application.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={applyHref}
              className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Apply Now
            </Link>
            <Link
              href="/loan-eligibility-calculator"
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Check Eligibility
            </Link>
            {relatedLoans.map((loan) => (
              <Link
                key={loan.href}
                href={loan.href}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                {loan.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
