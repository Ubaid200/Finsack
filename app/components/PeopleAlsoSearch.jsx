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
      className=" px-6 py-14"
    >
      <div className="mx-auto max-w-5xl text-center">
        <h2
          id="people-also-search-heading"
          className="text-2xl font-bold tracking-tight text-black md:text-3xl"
        >
          People also search for
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {searchLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full border border-black bg-white px-7 py-2.5 text-[15px] font-medium text-black transition  hover:bg-gray-300"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
