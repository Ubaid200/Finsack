import LoanProductTemplate from '@/app/components/LoanProductTemplate'

export const metadata = {
  title: 'Home Loan: Affordable Housing Finance & Long Tenure | FinSack',
  description:
    'Explore home loan options for buying, building, or renovating a home, plus home loan balance transfers. Check eligibility, documents, and EMI planning on FinSack.',
  keywords: [
    'home loan',
    'housing loan',
    'home loan interest rate',
    'home loan balance transfer',
    'home loan eligibility',
  ],
}

const homeLoanContent = {
  eyebrow: 'Loan Products',
  title: 'Home Loan',
  subtitle:
    'Turn your dream of owning, constructing, or renovating a home into reality with competitive interest rates and tenures up to 30 years.',
  applyHref:
    'https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MyZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1SQ0gyRnNDeg%3D%3D',
  overviewTitle: 'What is a Home Loan?',
  overviewDescription:
    'A home loan is a secured long-term housing finance facility where the purchased or constructed residential property acts as collateral. Because the loan is backed by property, home loans generally offer lower interest rates and longer repayment tenures than unsecured credit, helping keep monthly EMIs manageable.',
  highlightsTitle: 'Home Loan Options & Features',
  highlightsSubtitle:
    'Structured financing across every stage of home ownership.',
  highlights: [
    {
      title: 'Home Purchase & Resale',
      description:
        'Finance ready-to-move-in flats, under-construction apartments, or resale residential properties.',
    },
    {
      title: 'Plot & Construction Finance',
      description:
        'Support for purchasing residential land or constructing a house on an existing plot.',
    },
    {
      title: 'Renovation & Extension',
      description:
        'Upgrade, repair, or expand your existing home without depleting long-term savings.',
    },
    {
      title: 'Balance Transfer & Top-Up',
      description:
        'Shift an existing home loan to potentially lower interest rates or avail a top-up facility.',
    },
  ],
  eligibilityTitle: 'Typical Eligibility Criteria',
  eligibilityItems: [
    'Salaried or self-employed Indian residents (age typically 21 to 65/70 years at loan maturity)',
    'Stable documented income and verifiable employment or business vintage',
    'Strong credit history and low existing debt-to-income ratio',
    'Legally clear property title and technical valuation approval by the lender',
  ],
  documentsTitle: 'Commonly Required Documents',
  documentItems: [
    'KYC documents: PAN Card, Aadhaar Card, Passport, and photographs',
    'Income documents: Salary slips, Form 16, or 2–3 years of ITR & audited financials',
    'Bank statements for the last 6 months',
    'Property papers: Sale agreement, title deeds, approved building plan, and NOCs',
  ],
  checklistTitle: 'Smart Planning Before Taking a Home Loan',
  checklistItems: [
    {
      title: 'Plan Your Down Payment (LTV)',
      description:
        'Lenders typically finance 75% to 90% of the property value depending on loan size; plan upfront savings for the down payment plus stamp duty and registration.',
    },
    {
      title: 'Fixed vs Floating Interest Rates',
      description:
        'Most home loans are linked to external benchmarks like the repo rate (floating). Understand how rate revisions affect your EMI or tenure.',
    },
    {
      title: 'Add a Co-Applicant If Needed',
      description:
        'Applying jointly with an earning spouse or family member can boost combined loan eligibility.',
    },
    {
      title: 'Review Prepayment Terms',
      description:
        'Floating-rate individual home loans generally carry zero prepayment penalties, helping you reduce interest burden when you get bonuses.',
    },
  ],
  faqs: [
    {
      question: 'How much home loan can I get based on my salary?',
      answer:
        'Lenders usually calculate eligibility so that total EMIs stay within 45%–55% of net monthly income, alongside property valuation limits (LTV). You can estimate this using our Loan Eligibility Calculator.',
    },
    {
      question: 'Are there tax benefits on a home loan?',
      answer:
        'Home loan borrowers may be eligible for tax deductions on principal and interest under applicable provisions of the Income Tax Act, depending on the chosen tax regime and property status.',
    },
    {
      question: 'How long does home loan approval take?',
      answer:
        'Sanction of income eligibility can happen within days, while final disbursement also depends on legal and technical verification of the property.',
    },
  ],
  relatedLoans: [
    { label: 'Loan Against Property', href: '/products/loan-against-property' },
    { label: 'Personal Loan', href: '/products/personal-loans' },
  ],
}

export default function HomeLoansPage() {
  return <LoanProductTemplate {...homeLoanContent} />
}
