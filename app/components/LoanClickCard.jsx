import Link from "next/link";

const loanProducts = [
  {
    title: "Personal Loan",
    href: "/loan/personal-loan",
    image: "/product-icons/personal-icon.svg"
  },
  {
    title: "Business Loan",
    href: "https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MiZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT10cThla2g0Wg%3D%3D",
    image: "/product-icons/buisness-icon.svg"
  },
  {
    title: "Home Loan",
    href: "https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MyZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1SQ0gyRnNDeg%3D%3D",
    image: "/product-icons/home-icon.svg"
  },
  {
    title: "Gold Loan",
    href: "https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NSZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1vSFdPZW82cg%3D%3D",
    image: "/product-icons/gold-icon.svg"
  },

  {
    title: "Loan Against Property",
    href: "https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NCZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1Pd1FyeE9jMA%3D%3D",
    image: "/product-icons/secure-icon.svg"
  },
  {
    title: "Investment FD & Mutual Funds",
    href: "/product/investment",
    image: "/product-icons/investment-icon.svg"
  },
  {
    title: "Demat Account",
    href: "/product/demate",
    image: "/product-icons/demat-icon.svg"
  },
  {
    title: "Bank Account",
    href: "/product/bank-account",
    image: "/product-icons/bank-icon.svg"
  },
  {
    title: "Insurance",
    href: "https://crm.oneandro.com/customer-service?d=c29mdF9jb2RlPVJLTUFITVUzMjU5NDg1NiZ0b2tlbl9rZXk9OTJwczlxbXEmbG9naW5faWQ9MzI1OTQ4JnNoYXJlX2xlYWRfdHlwZT0xJnV0bV9zb3VyY2U9c2hhcmVfbGluaw%3D%3D",
    image: "/product-icons/insurance-icon.svg"
  },
  {
    title: "Credit Card",
    href: "/product/credit-card",
    image: "/product-icons/credit-card.svg"
  },
];

export default function LoanClickCard() {
  return (
    <section className="mx-auto my-6 w-full max-w-7xl px-6 py-10">
      <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300">
            Explore Marketplace
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 md:text-4xl [html.dark_&]:text-white">
            Financial Products
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-600 md:text-right [html.dark_&]:text-slate-400">
          Compare loans, credit cards, demat accounts, and insurance from India&apos;s top banks &amp; NBFCs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {loanProducts.map((product) => (
          <Link
            key={product.title}
            href={product.href}
            aria-label={product.title}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/70 hover:shadow-xl [html.dark_&]:border-slate-800 [html.dark_&]:bg-slate-900/90 [html.dark_&]:hover:border-blue-500/60"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70 transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-50/70 [html.dark_&]:bg-slate-800/80 [html.dark_&]:ring-slate-700">
                <img
                  src={product.image}
                  alt={product.title}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-14 w-14 object-contain"
                />
              </div>

              <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900 [html.dark_&]:text-slate-100">
                {product.title}
              </h3>
            </div>

            <div className="mt-5 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-900 shadow-xs transition-all group-hover:border-blue-500/60 group-hover:shadow-sm [html.dark_&]:border-slate-700! [html.dark_&]:bg-black! [html.dark_&]:text-white!">
                Apply
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}