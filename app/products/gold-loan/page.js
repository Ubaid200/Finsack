import LoanProductTemplate from '@/app/components/LoanProductTemplate'

export const metadata = {
  title: 'Gold Loan: Quick Funds Against Gold Jewellery | FinSack',
  description:
    'Explore secured gold loan options with fast processing, minimal documentation, and flexible repayment choices. Review gold purity, LTV, and safety tips on FinSack.',
  keywords: [
    'gold loan',
    'loan against gold',
    'gold loan interest rate',
    'instant gold loan',
    'gold jewellery loan',
  ],
}

const goldLoanContent = {
  eyebrow: 'Loan Products',
  title: 'Gold Loan',
  subtitle:
    'Raise quick funds against your household gold jewellery or bank-issued coins with minimal paperwork, competitive rates, and flexible repayment plans.',
  applyHref:
    'https://crm.oneandro.com/customer-service?d=c29mdGNvZGU9UktNQUhNVTMyNTk0ODU2JnByb2R1Y3RfaWQ9MSZzY29yZV90eXBlPUVxdWlmYXgmY2FtcGFpZ25fdHlwZT1Qcm9kdWN0JnByb2R1Y3RfY2F0ZWdvcnlfaWQ9NSZjYXRlZ29yeV9wdXJwb3NlX2lkPSZzb3VyY2U9Zmluc2FjayZzdWJfc291cmNlPXdlYnNpdGUmam91cm5leVN0b3BQb2ludD0mTGVuZGVyVHlwZT0mdXRtX3NvdXJjZT1xcl9nZW5lcmF0b3ImbG9naW5faWQ9MzI1OTQ4JnRva2VuX2tleT1vSFdPZW82cg%3D%3D',
  overviewTitle: 'What is a Gold Loan?',
  overviewDescription:
    'A gold loan is a secured loan where you pledge physical gold ornaments (typically 18 to 24 karat) with a bank or NBFC in exchange for immediate funds. Because the loan is backed by gold, lenders rely primarily on gold purity and weight rather than extensive income proof—making gold loans one of the fastest ways to meet short-term financial needs.',
  highlightsTitle: 'Key Benefits of Gold Loans',
  highlightsSubtitle:
    'Fast liquidity without selling your family gold assets.',
  highlights: [
    {
      title: 'Quick Disbursal',
      description:
        'After in-branch or doorstep gold valuation and KYC verification, funds are often disbursed the same day.',
    },
    {
      title: 'Minimal Documentation',
      description:
        'Basic KYC is usually sufficient, making it accessible even for individuals without formal salary slips.',
    },
    {
      title: 'Flexible Repayment Modes',
      description:
        'Choose regular monthly EMIs, monthly interest-only payments with principal at maturity, or bullet repayment.',
    },
    {
      title: 'Insured Safe Custody',
      description:
        'Pledged gold ornaments are sealed and stored in high-security vaults under lender custody until loan closure.',
    },
  ],
  eligibilityTitle: 'Typical Eligibility Criteria',
  eligibilityItems: [
    'Indian resident typically aged 18 to 75 years',
    'Ownership of gold jewellery (usually 18K–22K/24K; stones and gems are excluded from valuation)',
    'Valid KYC identity and address verification',
    'Salaried, self-employed, farmers, traders, and homemakers can apply',
  ],
  documentsTitle: 'Commonly Required Documents',
  documentItems: [
    'Identity proof: Aadhaar Card, PAN Card, Passport, or Voter ID',
    'Address proof: Aadhaar Card, Utility Bill, or Driving Licence',
    'Passport-size photographs as requested at the branch',
    'PAN Card may be mandatory for higher loan amounts as per regulatory norms',
  ],
  checklistTitle: 'What to Check Before Taking a Gold Loan',
  checklistItems: [
    {
      title: 'Understand Loan-to-Value (LTV)',
      description:
        'Regulated lenders generally finance up to 75% of the assessed pure gold value of the pledged ornaments.',
    },
    {
      title: 'Compare Repayment Structures',
      description:
        'Bullet or interest-only schemes ease monthly cash flow, but ensure you plan for the final principal repayment on time.',
    },
    {
      title: 'Check Valuation & Storage Charges',
      description:
        'Review assaying/valuation charges, processing fees, and late-payment penalties in the sanction letter.',
    },
    {
      title: 'Verify Release Process',
      description:
        'Confirm how quickly pledged ornaments are returned once you repay the outstanding principal and accrued interest.',
    },
  ],
  faqs: [
    {
      question: 'Are gemstones or diamonds included in gold loan valuation?',
      answer:
        'No. Lenders evaluate only the net weight and purity (karatage) of the gold content, excluding stones, pearls, or other embellishments.',
    },
    {
      question: 'Can I repay a gold loan early without penalty?',
      answer:
        'Many gold loan schemes allow part-payment or early closure with minimal or zero prepayment charges—always verify your specific scheme terms.',
    },
    {
      question: 'Do I need a high CIBIL score for a gold loan?',
      answer:
        'Because gold serves as direct collateral, credit score requirements are typically much more flexible than for unsecured loans.',
    },
  ],
  relatedLoans: [
    { label: 'Personal Loan', href: '/products/personal-loans' },
    { label: 'Loan Against Property', href: '/products/loan-against-property' },
  ],
}

export default function GoldLoanPage() {
  return <LoanProductTemplate {...goldLoanContent} />
}
