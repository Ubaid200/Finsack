import Link from 'next/link'

const APPLY_HREF =
  'https://crm.oneandro.com/customer-service?d=c29mdF9jb2RlPVJLTUFITVUzMjU5NDg1NiZ0b2tlbl9rZXk9OTJwczlxbXEmbG9naW5faWQ9MzI1OTQ4JnNoYXJlX2xlYWRfdHlwZT0xJnV0bV9zb3VyY2U9c2hhcmVfbGluaw%3D%3D'

export default function InsurancePageTemplate({
  eyebrow,
  title,
  subtitle,
  overviewTitle,
  overviewDescription,
  plansTitle,
  plansSubtitle,
  plans,
  coverageTitle,
  coveredItems,
  exclusionsTitle,
  exclusionItems,
  checklistTitle,
  checklistItems,
  faqs,
  relatedLinks,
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
              href={APPLY_HREF}
              className="rounded-full bg-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-400"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Talk to an Advisor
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
              {plansTitle}
            </h2>
            <p className="mt-4 leading-7 text-slate-600">{plansSubtitle}</p>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <article
                key={plan.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">
                  {plan.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {plan.description}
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
              {coverageTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {coveredItems.map((item) => (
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
              {exclusionsTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-slate-700">
              {exclusionItems.map((item) => (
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
            Ready to explore your insurance options?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-700">
            Review coverage terms, deductibles, and policy benefits carefully
            before applying, or connect with our team for guidance.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href={APPLY_HREF}
              className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Get Insurance Quote
            </Link>
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
