import LoanProductTemplate from '@/app/components/LoanProductTemplate'

export const metadata = {
  title: 'Personal Loan: Eligibility, Documents & Flexible Repayment | FinSack',
  description:
    'Explore unsecured personal loan options for medical, travel, wedding, or debt consolidation needs. Review eligibility, documents, and repayment tips with FinSack.',
  keywords: [
    'personal loan',
    'instant personal loan',
    'unsecured loan',
    'personal loan eligibility',
    'personal loan documents',
  ],
}

const personalLoanContent = {
  eyebrow: 'Loan Products',
  title: 'Personal Loan',
  subtitle:
    'Access quick, collateral-free funds for planned milestones or urgent expenses with flexible repayment tenures and transparent terms.',
  applyHref:
    'https://crm.oneandro.com/customer-service?d=c29mdF9jb2RlPVJLTUFITVUzMjU5NDg1NiZ0b2tlbl9rZXk9OTJwczlxbXEmbG9naW5faWQ9MzI1OTQ4JnNoYXJlX2xlYWRfdHlwZT0xJnV0bV9zb3VyY2U9c2hhcmVfbGluaw%3D%3D',
  secondaryCta: {
    label: 'Explore Live Lender Offers',
    href: '/loan/personal-loan',
  },
  overviewTitle: 'What is a Personal Loan?',
  overviewDescription:
    'A personal loan is an unsecured loan offered by banks and NBFCs that does not require collateral or security. You receive a lump-sum amount and repay it through fixed monthly EMIs over an agreed tenure—making it useful for medical expenses, home renovation, education, wedding costs, or debt consolidation.',
  highlightsTitle: 'Key Highlights of Personal Loans',
  highlightsSubtitle:
    'Designed for quick disbursal and versatile personal use without pledging assets.',
  highlights: [
    {
      title: 'No Collateral Required',
      description:
        'Approved based on your income, employment stability, and credit profile without pledging property or gold.',
    },
    {
      title: 'Flexible End-Use',
      description:
        'Use the funds for emergencies, travel, home upgrades, medical bills, or consolidating high-interest dues.',
    },
    {
      title: 'Digital & Paperless Flow',
      description:
        'Many participating lenders support online e-KYC, digital bank statement verification, and fast approval.',
    },
    {
      title: 'Predictable EMIs',
      description:
        'Repay in structured monthly instalments across tenures typically ranging from 12 to 60 months.',
    },
  ],
  eligibilityTitle: 'Typical Eligibility Criteria',
  eligibilityItems: [
    'Applicant age generally between 21 and 60 years (varies by lender)',
    'Salaried employee or self-employed individual with steady monthly income',
    'Minimum monthly income and work/business continuity threshold as set by the lender',
    'Healthy CIBIL/credit score and manageable existing EMI obligations',
  ],
  documentsTitle: 'Commonly Required Documents',
  documentItems: [
    'Identity & address proof: PAN Card, Aadhaar Card, Passport, or Voter ID',
    'Income proof: Recent salary slips (for salaried) or ITR & financials (for self-employed)',
    'Bank statements for the last 3 to 6 months showing regular income credits',
    'Employment or business proof where requested by the lender',
  ],
  checklistTitle: 'Things to Compare Before Applying',
  checklistItems: [
    {
      title: 'Interest Rate & APR',
      description:
        'Compare both the advertised interest rate and processing fees, insurance charges, or GST to understand the true borrowing cost.',
    },
    {
      title: 'Prepayment & Foreclosure Rules',
      description:
        'Check whether part-payment or early closure is allowed and if any foreclosure charges apply after the lock-in period.',
    },
    {
      title: 'EMI Affordability',
      description:
        'Use an EMI calculator to ensure your total monthly EMIs stay comfortably within your monthly budget.',
    },
    {
      title: 'Credit Score Impact',
      description:
        'Avoid submitting too many simultaneous loan applications; compare eligibility first to protect your credit score.',
    },
  ],
  faqs: [
    {
      question: 'How fast can a personal loan be disbursed?',
      answer:
        'With complete digital KYC and income verification, many participating lenders complete approval within hours to a few working days, subject to checks.',
    },
    {
      question: 'What credit score is usually preferred for a personal loan?',
      answer:
        'A score of 750 or above typically improves approval chances and interest rate offers, though each lender evaluates income and overall credit history independently.',
    },
    {
      question: 'Can I close my personal loan early?',
      answer:
        'Most lenders permit foreclosure after a minimum number of EMIs, sometimes with a nominal foreclosure fee as stated in the loan agreement.',
    },
  ],
  relatedLoans: [
    { label: 'Home Loan', href: '/products/home-loans' },
    { label: 'Business Loan', href: '/products/business-loans' },
  ],
}

export default function PersonalLoansPage() {
  return <LoanProductTemplate {...personalLoanContent} />
}
