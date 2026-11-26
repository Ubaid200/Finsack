import InsurancePageTemplate from '@/app/components/InsurancePageTemplate'

export const metadata = {
  title: 'Life Insurance: Term, Savings & Family Protection | FinSack',
  description:
    'Understand life insurance options including term plans, endowment plans, whole life, and retirement solutions. Compare coverage factors and claim essentials with FinSack.',
  keywords: [
    'life insurance',
    'term life insurance',
    'family protection plan',
    'endowment plan',
    'life cover',
  ],
}

const lifeContent = {
  eyebrow: 'Insurance',
  title: 'Life Insurance',
  subtitle:
    'Secure your family’s financial future, replace lost income, and protect long-term goals like education, home loans, and retirement.',
  overviewTitle: 'What is Life Insurance?',
  overviewDescription:
    'Life insurance is a long-term financial safety net between you and an insurer. In exchange for regular premiums, the insurer pays a lump sum (death benefit) to your nominees if an unfortunate event occurs during the policy term. Certain plans also include maturity or savings benefits to support life milestones.',
  plansTitle: 'Types of Life Insurance Plans',
  plansSubtitle:
    'Select a life insurance structure aligned with your dependents, liabilities, and long-term financial objectives.',
  plans: [
    {
      title: 'Term Life Insurance',
      description:
        'Pure protection offering a high sum assured at affordable premiums for a fixed policy tenure to safeguard your dependents.',
    },
    {
      title: 'Whole Life Cover',
      description:
        'Provides lifelong coverage (typically up to age 99 or 100) to support long-term estate planning and family legacy goals.',
    },
    {
      title: 'Endowment & Savings Plans',
      description:
        'Combines life protection with disciplined savings, offering a maturity payout if you outlive the policy term.',
    },
    {
      title: 'ULIP & Retirement Plans',
      description:
        'Market-linked or pension-oriented plans designed for long-term wealth creation, child milestones, or post-retirement income.',
    },
  ],
  coverageTitle: 'Key Benefits & Coverage Features',
  coveredItems: [
    'Lump-sum death benefit paid to your nominated family members',
    'Income replacement to help cover household expenses, school fees, and ongoing EMIs',
    'Optional riders such as Accidental Death Benefit, Critical Illness, and Waiver of Premium',
    'Flexible payout choices: lump sum, monthly income, or a combination',
    'Potential tax benefits on premiums and payouts subject to prevailing tax laws',
  ],
  exclusionsTitle: 'Important Terms & Things to Verify',
  exclusionItems: [
    'Non-disclosure or misrepresentation of health history, smoking habits, or occupation can affect claims',
    'Standard waiting or exclusion clauses (such as the initial suicide clause window) apply as per policy terms',
    'Review policy lock-in periods, surrender charges, and fund charges on savings or market-linked plans',
    'Keep nominee details updated so claim settlement stays smooth for your family',
  ],
  checklistTitle: 'How to Choose the Right Life Cover',
  checklistItems: [
    {
      title: 'Calculate Adequate Sum Assured',
      description:
        'A common rule of thumb is 10–15x annual income plus outstanding loans and major future goals such as children’s higher education.',
    },
    {
      title: 'Pick the Right Policy Tenure',
      description:
        'Choose a term that covers your active earning years and major financial responsibilities—often until retirement age.',
    },
    {
      title: 'Review Claim Settlement Metrics',
      description:
        'Check the insurer’s Claim Settlement Ratio, solvency margin, and customer support track record before finalizing.',
    },
    {
      title: 'Disclose Medical Details Honestly',
      description:
        'Provide accurate age, lifestyle, income, and medical history at application time so future claims are not disputed.',
    },
  ],
  faqs: [
    {
      question: 'How is term insurance different from other life insurance plans?',
      answer:
        'Term insurance focuses purely on life protection, giving a much larger sum assured per rupee of premium without an investment component. Savings or ULIP plans split premiums between protection and savings or market investments.',
    },
    {
      question: 'When is the best time to buy life insurance?',
      answer:
        'Buying earlier in your career typically locks in lower annual premiums for the entire policy term and helps you secure coverage while your health profile is strong.',
    },
    {
      question: 'Can I add riders to my life insurance policy?',
      answer:
        'Yes. Many policies allow riders such as Critical Illness, Accidental Death, or Waiver of Premium for additional protection at a modest extra cost.',
    },
  ],
  relatedLinks: [
    { label: 'Explore Health Insurance', href: '/insurance/health' },
    { label: 'Explore Vehicle Insurance', href: '/insurance/vehicle' },
  ],
}

export default function LifeInsurancePage() {
  return <InsurancePageTemplate {...lifeContent} />
}
