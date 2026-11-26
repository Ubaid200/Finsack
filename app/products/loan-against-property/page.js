import LoanProductTemplate from '@/app/components/LoanProductTemplate'

export const metadata = {
  title: 'Loan Against Property (LAP): High-Value Secured Finance | FinSack',
  description:
    'Unlock the value of your residential or commercial property with a Loan Against Property. Compare interest benefits, eligibility, and documentation on FinSack.',
  keywords: [
    'loan against property',
    'LAP loan',
    'mortgage loan',
    'property loan',
    'secured business finance',
  ],
}

const lapContent = {
  eyebrow: 'Loan Products',
  title: 'Loan Against Property',
  subtitle:
    'Leverage your residential, commercial, or industrial property to raise high-value funds at lower interest rates with long repayment tenures.',
  applyHref:
    'https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NCZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1Pd1FyeE9jMA%3D%3D',
  overviewTitle: 'What is a Loan Against Property (LAP)?',
  overviewDescription:
    'A Loan Against Property (LAP) is a secured mortgage loan where you pledge an owned residential or commercial property as collateral while continuing to use or occupy it. Because the loan is backed by immovable property, lenders typically offer larger loan amounts, lower interest rates than unsecured loans, and tenures up to 15–20 years.',
  highlightsTitle: 'Why Consider a Loan Against Property',
  highlightsSubtitle:
    'Unlock dormant property equity for business growth or major personal commitments.',
  highlights: [
    {
      title: 'High Loan Quantum',
      description:
        'Access substantial funding—commonly up to 60%–75% of the property’s assessed market value, subject to income eligibility.',
    },
    {
      title: 'Lower Interest Rates',
      description:
        'Secured mortgage backing typically makes LAP significantly more affordable than unsecured personal or business loans.',
    },
    {
      title: 'Long Repayment Tenures',
      description:
        'Spread repayments across up to 15 or 20 years to keep monthly EMIs comfortable for your cash flow.',
    },
    {
      title: 'Continued Property Usage',
      description:
        'Continue residing in, operating from, or earning rental income on the mortgaged property.',
    },
  ],
  eligibilityTitle: 'Typical Eligibility Criteria',
  eligibilityItems: [
    'Salaried individuals, self-employed professionals, or business owners owning clear-title property',
    'Property must be free from legal disputes and marketable as per lender legal/technical checks',
    'Steady income source capable of servicing the monthly EMIs comfortably',
    'Satisfactory credit history and repayment track record',
  ],
  documentsTitle: 'Commonly Required Documents',
  documentItems: [
    'Applicant & co-owner KYC: PAN Card, Aadhaar Card, and address proof',
    'Income proof: Salary slips/Form 16 or 2–3 years ITR with audited business financials',
    'Last 6–12 months of primary bank account statements',
    'Complete chain of property title deeds, sanctioned plan, tax receipts, and occupancy certificate',
  ],
  checklistTitle: 'Key Factors to Evaluate for LAP',
  checklistItems: [
    {
      title: 'Loan-to-Value (LTV) & Valuation',
      description:
        'Sanctioned amount depends on both the lender’s independent property valuation and your repayment capacity.',
    },
    {
      title: 'End-Use Compliance',
      description:
        'Funds can be used for business expansion, education, medical needs, or debt consolidation—but not for speculative activities.',
    },
    {
      title: 'Legal & Technical Timeline',
      description:
        'Because property title and valuation checks are involved, LAP processing usually takes slightly longer than unsecured loans.',
    },
    {
      title: 'Overdraft vs Term Loan Option',
      description:
        'Some lenders offer a LAP Overdraft (Drop-line OD) so you pay interest only on the amount actually utilized.',
    },
  ],
  faqs: [
    {
      question: 'Can I continue living in or renting out the mortgaged property?',
      answer:
        'Yes. You retain ownership and possession of the property while only the title documents remain pledged with the lender until full repayment.',
    },
    {
      question: 'What types of property are accepted for LAP?',
      answer:
        'Lenders generally accept self-occupied, rented, or vacant residential homes, commercial shops/offices, and select industrial properties with clear legal titles.',
    },
    {
      question: 'How is LAP different from a Home Loan?',
      answer:
        'A home loan is specifically for buying, building, or renovating a house, whereas LAP lets you mortgage an existing property to raise funds for business or personal needs.',
    },
  ],
  relatedLoans: [
    { label: 'Home Loan', href: '/products/home-loans' },
    { label: 'Business Loan', href: '/products/business-loans' },
  ],
}

export default function LoanAgainstPropertyPage() {
  return <LoanProductTemplate {...lapContent} />
}
