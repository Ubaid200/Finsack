'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  SECURED_CIBIL_BUILDER_STEPS,
  getCibilEligibilityProfile,
} from '@/lib/cibil-eligibility'

function OfferCard({ item, type }) {
  const isSecuredCard = type === 'secured'

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-lg [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 p-2 [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-800 ${
              isSecuredCard ? 'h-16 w-24' : 'h-14 w-14'
            }`}
          >
            <Image
              src={item.logo}
              alt={item.title}
              width={120}
              height={80}
              className="h-full w-full object-contain"
            />
          </div>

          <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 [html.dark_&]:bg-blue-950/70 [html.dark_&]:text-blue-300">
            {item.tag}
          </span>
        </div>

        <h4 className="mt-4 text-base font-bold tracking-tight text-slate-900 [html.dark_&]:text-white">
          {item.title}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 [html.dark_&]:text-slate-300">
          {item.subtitle}
        </p>

        {Array.isArray(item.highlights) && item.highlights.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {item.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 [html.dark_&]:bg-slate-800 [html.dark_&]:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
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
            Check &amp; Apply
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  )
}

export default function CibilEligibilitySection({ scoreData = null }) {
  const profile = getCibilEligibilityProfile(scoreData)

  return (
    <section
      aria-label="Personalized eligibility and product suggestions"
      className="mt-8 space-y-6"
    >
      {/* Eligibility Summary Banner */}
      <div className="rounded-3xl border border-slate-200 bg-linear-to-br from-slate-50 via-white to-blue-50/70 p-6 shadow-xs md:p-8 [html.dark_&]:border-slate-800 [html.dark_&]:from-slate-900 [html.dark_&]:via-slate-900 [html.dark_&]:to-blue-950/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold ${profile.badgeClass}`}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {profile.eligibilityBadge}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 [html.dark_&]:text-slate-400">
            CIBIL Based Eligibility
          </span>
        </div>

        <h3 className="mt-3 text-xl font-black tracking-tight text-slate-900 md:text-2xl [html.dark_&]:text-white">
          {profile.headline}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base [html.dark_&]:text-slate-300">
          {profile.summary}
        </p>
      </div>

      {/* Credit Card Suggestions */}
      {profile.creditCards.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-900 md:text-xl [html.dark_&]:text-white">
                {profile.hasScore && profile.score >= 650
                  ? 'Recommended Credit Cards for You'
                  : 'Recommended Secured Credit Cards (FD-Backed)'}
              </h3>
              <p className="text-xs text-slate-500 [html.dark_&]:text-slate-400">
                {profile.hasScore && profile.score >= 650
                  ? 'Based on your saved CIBIL score & Equifax profile'
                  : 'Best options to start or rebuild your CIBIL score without rejection'}
              </p>
            </div>
            <Link
              href="/product/credit-card"
              className="text-xs font-semibold text-blue-600 hover:underline [html.dark_&]:text-blue-400"
            >
              View All Credit Cards →
            </Link>
          </div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              profile.creditCards.length === 2
                ? 'md:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {profile.creditCards.map((card) => (
              <OfferCard
                key={card.id}
                item={card}
                type={
                  profile.hasScore && profile.score >= 650
                    ? 'unsecured'
                    : 'secured'
                }
              />
            ))}
          </div>
        </div>
      )}

      {/* Personal Loan Suggestions */}
      {profile.personalLoans.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-900 md:text-xl [html.dark_&]:text-white">
                Eligible Personal Loan Offers
              </h3>
              <p className="text-xs text-slate-500 [html.dark_&]:text-slate-400">
                Matched to your CIBIL score with quick digital approval
              </p>
            </div>
            <Link
              href="/loan/personal-loan"
              className="text-xs font-semibold text-blue-600 hover:underline [html.dark_&]:text-blue-400"
            >
              View All Personal Loans →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {profile.personalLoans.map((loan) => (
              <OfferCard key={loan.id} item={loan} type="loan" />
            ))}
          </div>
        </div>
      )}

      {/* Secured Credit Card CIBIL Builder Guide (when no score or score < 650) */}
      {profile.showSecuredBuilderGuide && (
        <div className="rounded-3xl border border-emerald-200/80 bg-linear-to-br from-emerald-50/70 via-white to-teal-50/60 p-6 shadow-xs md:p-8 [html.dark_&]:border-emerald-900/60 [html.dark_&]:from-emerald-950/30 [html.dark_&]:via-slate-900 [html.dark_&]:to-slate-900">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800 [html.dark_&]:bg-emerald-950 [html.dark_&]:text-emerald-300">
            CIBIL Score Builder Guide
          </span>
          <h3 className="mt-3 text-xl font-black tracking-tight text-slate-900 md:text-2xl [html.dark_&]:text-white">
            Secured Credit Card se apna CIBIL Score kaise generate karein?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base [html.dark_&]:text-slate-300">
            Agar aapka CIBIL score abhi generate nahi hua hai ya kam hai, to FD-backed Secured Credit Card sabse fast aur guaranteed tarika hai apna credit score banane ka:
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SECURED_CIBIL_BUILDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-emerald-200/70 bg-white/90 p-4 [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900/90"
              >
                <span className="inline-flex rounded-lg bg-emerald-600/10 px-2.5 py-1 text-xs font-black text-emerald-700 [html.dark_&]:bg-emerald-500/20 [html.dark_&]:text-emerald-300">
                  Step {item.step}
                </span>
                <h4 className="mt-2.5 text-sm font-bold text-slate-900 [html.dark_&]:text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 [html.dark_&]:text-slate-300">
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
  )
}
