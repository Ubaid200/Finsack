import Link from "next/link";

const searchLinks = [
  { label: "Personal Loan", href: "/products/personal-loans" },
  { label: "Marriage Loan", href: "/loan/personal-loan" },
  { label: "Vehicle Loan", href: "/loan/personal-loan" },
  { label: "Travel Loan", href: "/loan/personal-loan" },
  { label: "Shopping Loan", href: "/loan/personal-loan" },
  { label: "Medical Loan", href: "/loan/personal-loan" },
  { label: "Home Renovation Loan", href: "/products/home-loans" },
  { label: "Education Loan", href: "/loan/personal-loan" },
  { label: "EMI Calculator", href: "/emi-calculator" },
  { label: "Personal loan EMI Calculator", href: "/emi-calculator" },
  { label: "Interest rate calculator", href: "/interest-rate-calculator" },
];

export default function PeopleAlsoSearch() {
  return (
    <section
      aria-labelledby="people-also-search-heading"
      className="border-t border-slate-200/80 bg-slate-50/80 px-6 py-16 [html.dark_&]:border-slate-800/80 [html.dark_&]:bg-slate-950/60"
    >
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600 ring-1 ring-slate-200 [html.dark_&]:bg-slate-900 [html.dark_&]:text-slate-300 [html.dark_&]:ring-slate-700">
          Quick Links
        </span>
        <h2
          id="people-also-search-heading"
          className="mt-3 text-2xl font-black tracking-tight text-slate-900 md:text-3xl [html.dark_&]:text-white"
        >
          People also search for
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {searchLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm [html.dark_&]:border-slate-700 [html.dark_&]:bg-slate-900 [html.dark_&]:text-slate-200 [html.dark_&]:hover:border-blue-400 [html.dark_&]:hover:bg-blue-950/50 [html.dark_&]:hover:text-blue-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
