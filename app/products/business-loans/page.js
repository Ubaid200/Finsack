import LoanProductTemplate from '@/app/components/LoanProductTemplate'

export const metadata = {
  title: 'Business Loan: Working Capital & Growth Finance | FinSack',
  description:
    'Explore unsecured and secured business loan solutions for MSMEs, traders, and professionals. Compare eligibility, required documents, and growth tips with FinSack.',
  keywords: [
    'business loan',
    'MSME loan',
    'working capital loan',
    'business loan eligibility',
    'SME finance',
  ],
}

const businessLoanContent = {
  eyebrow: 'Loan Products',
  title: 'Business Loan',
  subtitle:
    'Fuel working capital, inventory, equipment upgrades, and business expansion with tailored financing for MSMEs, proprietors, and companies.',
  applyHref:
    'https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9MiZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT10cThla2g0Wg%3D%3D',
  overviewTitle: 'What is a Business Loan?',
  overviewDescription:
    'A business loan provides dedicated capital to start, stabilize, or scale commercial operations. Depending on your business turnover, vintage, and credit profile, lenders offer unsecured term loans, working capital lines, invoice financing, or machinery loans so you can seize growth opportunities without disrupting daily cash flow.',
  highlightsTitle: 'Business Financing Solutions',
  highlightsSubtitle:
    'Flexible funding options structured for retailers, manufacturers, service providers, and professionals.',
  highlights: [
    {
      title: 'Working Capital Support',
      description:
        'Bridge seasonal cash-flow gaps, manage vendor payments, and fund day-to-day operational expenses smoothly.',
    },
    {
      title: 'Expansion & Inventory',
      description:
        'Stock up ahead of peak demand, open new branches, or invest in marketing and distribution.',
    },
    {
      title: 'Equipment & Machinery',
      description:
        'Upgrade tools, technology, or production machinery to increase output and efficiency.',
    },
    {
      title: 'Collateral-Free Options',
      description:
        'Eligible MSMEs and self-employed professionals can access unsecured business loans based on cash flow and GST/ITR records.',
    },
  ],
  eligibilityTitle: 'Typical Eligibility Criteria',
  eligibilityItems: [
    'Sole proprietors, partnerships, LLPs, private limited companies, or self-employed professionals',
    'Minimum business vintage (commonly 1 to 3 years of continuous operations)',
    'Minimum annual turnover and profitable financial track record as per lender norms',
    'Healthy personal and business credit score with clean banking conduct',
  ],
  documentsTitle: 'Commonly Required Documents',
  documentItems: [
    'KYC of business & promoters: PAN, Aadhaar, and address proof',
    'Business registration proof: GST certificate, Udyam Registration, Shop Act, or Partnership Deed/MOA',
    'Financial statements: ITR for 2–3 years, P&L account, and balance sheet',
    'Current/business bank account statements for the last 6 to 12 months and GST returns',
  ],
  checklistTitle: 'Preparing for a Business Loan Application',
  checklistItems: [
    {
      title: 'Match Tenure to Cash Flow',
      description:
        'Use short-term facilities for inventory cycles and term loans for long-term expansion or asset purchases.',
    },
    {
      title: 'Keep GST & Banking Consistent',
      description:
        'Consistent business credits in your primary current account and timely GST filings strengthen underwriting confidence.',
    },
    {
      title: 'Compare Total Cost of Credit',
      description:
        'Check processing fees, annual renewal charges (for overdrafts), and prepayment terms alongside interest rates.',
    },
    {
      title: 'Separate Personal & Business Finances',
      description:
        'Maintaining dedicated business bank accounts makes financial assessment faster and cleaner.',
    },
  ],
  faqs: [
    {
      question: 'Can a small business get a loan without collateral?',
      answer:
        'Yes, many banks and NBFCs offer unsecured business loans based on business vintage, bank statement cash flows, GST filings, and credit history.',
    },
    {
      question: 'What is the typical repayment tenure for a business loan?',
      answer:
        'Unsecured business term loans generally range from 12 to 48 or 60 months, while secured commercial loans can extend longer.',
    },
    {
      question: 'Does GST registration help in getting a business loan?',
      answer:
        'Yes. Active GST filings provide verified turnover data, which often speeds up credit evaluation and improves loan limits.',
    },
  ],
  relatedLoans: [
    { label: 'Loan Against Property', href: '/products/loan-against-property' },
    { label: 'Personal Loan', href: '/products/personal-loans' },
  ],
}

export default function BusinessLoansPage() {
  return <LoanProductTemplate {...businessLoanContent} />
}
