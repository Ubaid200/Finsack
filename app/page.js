import Link from "next/link";
import LoanCard from "./components/LoanCard";
import LoanClickCard from "./components/LoanClickCard";
import Marquee from "./components/Marquee";
import HeroTypingText from "./components/HeroTypingText";
import RevealUp from "./components/RevealUp";
import PeopleAlsoSearch from "./components/PeopleAlsoSearch";
import HomeCibilSuggestions from "./components/HomeCibilSuggestions";
import Image from "next/image";

export default function Home() {
  const loans = [
    {
      title: "Personal Loan",
      description:
        "Get a personal loan for your financial needs with flexible repayment options, competitive interest rates, and a simple application process.",
      icon: "/icons/personal-loan-icon.svg",
    },
    {
      title: "Home Loan",
      description:
        "Make your dream of owning a home a reality with affordable home loan options, flexible repayment plans, and competitive interest rates.",
      icon: "/icons/home-icon.svg",
    },
    {
      title: "Business Loan",
      description:
        "Grow and expand your business with flexible business loan options designed to support working capital, expansion, and other business needs.",
      icon: "/icons/business-loan.svg",
    },
    {
      title: "Secure Loan",
      description:
        "Choose secure loan solutions with flexible options and transparent terms to meet your financial requirements with greater confidence.",
      icon: "/icons/locker-icon.svg",
    },
  ];
  return (
    <main className="overflow-x-hidden">
      {/* Modern Fintech Hero */}
      <section
        className="relative flex min-h-160 items-center overflow-hidden bg-cover bg-center px-6"
        style={{ backgroundImage: "url('/hero-banner.jpg')" }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/92 via-slate-900/80 to-blue-950/55" />
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-7xl py-28 md:py-32">
          <div className="max-w-2xl text-left text-white">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              India&apos;s Modern Financial Marketplace
            </span>

            <HeroTypingText />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/95 md:text-lg">
              Personalized financial planning, instant loan comparisons, free CIBIL insights, and expert support to help your future move forward with confidence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="https://crm.oneandro.com/customer-service?d=c29mdF9jb2RlPVJLTUFITVUzMjU5NDg1NiZ0b2tlbl9rZXk9OTJwczlxbXEmbG9naW5faWQ9MzI1OTQ4JnNoYXJlX2xlYWRfdHlwZT0xJnV0bV9zb3VyY2U9c2hhcmVfbGluaw%3D%3D"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500"
              >
                Apply Now
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/cibil-score"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                Check Free CIBIL Score
              </Link>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xl font-extrabold text-white">50+</p>
                <p className="text-xs text-slate-300">Banks &amp; NBFCs</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">8.50%</p>
                <p className="text-xs text-slate-300">Rates Starting p.a.</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">100%</p>
                <p className="text-xs text-slate-300">Digital Process</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-white">Free</p>
                <p className="text-xs text-slate-300">Equifax Score</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized CIBIL Eligibility & Suggestions (when logged in) */}
      <HomeCibilSuggestions />

      {/* Services Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300">
            Core Solutions
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl [html.dark_&]:text-white">
            Services We Offer
          </h2>
          <p className="mt-3 text-sm text-slate-600 md:text-base [html.dark_&]:text-slate-400">
            Tailored credit solutions with transparent terms, competitive interest rates, and fast digital approvals.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 min-[820px]:grid-cols-2 lg:grid-cols-4">
          {loans.map((loan) => (
            <LoanCard
              key={loan.title}
              title={loan.title}
              description={loan.description}
              icon={loan.icon}
            />
          ))}
        </div>
      </section>

      {/* Partners Marquee */}
      <section className="border-y border-slate-200/70 bg-slate-50/60 py-14 [html.dark_&]:border-slate-800/80 [html.dark_&]:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 [html.dark_&]:text-blue-400">
            Trusted Network
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 md:text-3xl [html.dark_&]:text-white">
            Our Top Lending Partners
          </h2>
        </div>
        <Marquee />
      </section>

      {/* Why Choose FinSack */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-16">
        <RevealUp className="text-left">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 [html.dark_&]:bg-emerald-950/60 [html.dark_&]:text-emerald-300">
            Why FinSack
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl [html.dark_&]:text-white">
            Why Choose FinSack?
          </h2>

          <p className="mt-5 leading-relaxed text-slate-700 md:text-lg [html.dark_&]:text-slate-300">
            At <strong>FinSack</strong>, we bring multiple financial solutions together on one platform, making it easier for you to find and apply for the right product based on your needs. From <strong>multiple banks and NBFCs</strong> for Business Loans and Secured Personal Loans to a wide range of <strong>insurance options</strong> including Car, Bike, Life, Health, and General Insurance, you can explore everything in one place.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700 md:text-lg [html.dark_&]:text-slate-300">
            Looking to invest or start your investment journey? FinSack also provides access to <strong>multiple Demat Account options, Mutual Funds, and Fixed Deposits (FDs)</strong> from various providers—all through one simple, convenient process.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              "Multi-Bank & NBFCs",
              "All-in-One Insurance",
              "Demat, Mutual Funds & FDs",
            ].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-900 [html.dark_&]:text-slate-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                {tag}
              </span>
            ))}
          </div>
        </RevealUp>

        <div className="flex justify-center md:justify-end">
          <div className="relative rounded-3xl border border-slate-200/80 bg-linear-to-br from-blue-50/70 via-white to-slate-50 p-6 shadow-lg [html.dark_&]:border-slate-800 [html.dark_&]:from-slate-900 [html.dark_&]:via-slate-900 [html.dark_&]:to-blue-950/30">
            <Image
              src="/house.png"
              alt="FinSack financial platform"
              width={500}
              height={320}
              className="h-auto w-full max-w-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* Product Marketplace Grid */}
      <section className="bg-slate-50/70 py-8 [html.dark_&]:bg-slate-950/30">
        <LoanClickCard />
      </section>

      {/* Instant Approvals Highlight */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200/90 bg-linear-to-br from-blue-50/80 via-white to-indigo-50/70 p-8 shadow-sm md:grid-cols-2 md:gap-16 md:p-12 [html.dark_&]:border-slate-800 [html.dark_&]:from-slate-900 [html.dark_&]:via-slate-900 [html.dark_&]:to-blue-950/40">
          <div className="flex justify-center">
            <Image
              src="/illution.svg"
              alt="Home for a home loan"
              width={582}
              height={332}
              className="h-auto w-full max-w-md object-contain"
            />
          </div>
          <div className="text-center md:text-right">
            <span className="inline-flex items-center rounded-full bg-blue-600/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 [html.dark_&]:bg-blue-500/20 [html.dark_&]:text-blue-300">
              Starting @ 8.50% p.a.
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl [html.dark_&]:text-white">
              Get instant approvals on Personal loans
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg [html.dark_&]:text-slate-300">
              With interest rates as low as 8.50% p.a., and a flexible repayment tenure of up to 30 years.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-end">
              <Link
                href="/loan-eligibility-calculator"
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-blue-500 hover:text-blue-600 [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-800 [html.dark_&]:text-slate-100"
              >
                Check Eligibility
              </Link>
              <Link
                href="/products/personal-loans"
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700"
              >
                Explore Personal Loans
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PeopleAlsoSearch />
    </main>
  )
}
