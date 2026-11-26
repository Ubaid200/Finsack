import InsurancePageTemplate from '@/app/components/InsurancePageTemplate'

export const metadata = {
  title: 'Health Insurance: Individual, Family & Cashless Care | FinSack',
  description:
    'Explore health insurance plans for individuals, families, and senior citizens. Learn about cashless hospitalization, waiting periods, and coverage benefits with FinSack.',
  keywords: [
    'health insurance',
    'medical insurance',
    'family floater health plan',
    'cashless hospitalization',
    'senior citizen health insurance',
  ],
}

const healthContent = {
  eyebrow: 'Insurance',
  title: 'Health Insurance',
  subtitle:
    'Safeguard your savings from rising medical and hospitalization expenses with cashless treatment, pre- and post-hospitalization care, and annual preventive checkups.',
  overviewTitle: 'What is Health Insurance?',
  overviewDescription:
    'Health insurance covers medical expenses arising from illnesses, injuries, surgeries, and hospitalization. Instead of paying sudden hospital bills out of your emergency fund or investments, a health policy absorbs eligible inpatient, daycare, and diagnostic costs—either directly via a cashless hospital network or through reimbursement.',
  plansTitle: 'Types of Health Insurance Plans',
  plansSubtitle:
    'Choose coverage tailored to your age, family size, existing medical needs, and preferred hospital network.',
  plans: [
    {
      title: 'Individual Health Plan',
      description:
        'Dedicated sum insured for one person, ideal for young professionals or family members needing separate coverage limits.',
    },
    {
      title: 'Family Floater Plan',
      description:
        'Covers your spouse, children, and dependents under one shared sum insured with a single consolidated premium.',
    },
    {
      title: 'Senior Citizen Cover',
      description:
        'Specially structured for parents and older adults, addressing age-related medical needs and regular health monitoring.',
    },
    {
      title: 'Critical Illness & Super Top-Up',
      description:
        'Provides a lump-sum payout for major illnesses or boosts your existing health cover affordably above a chosen deductible.',
    },
  ],
  coverageTitle: 'What Health Policies Usually Cover',
  coveredItems: [
    'In-patient hospitalization including room rent, ICU, surgeon fees, and medicines',
    'Pre-hospitalization and post-hospitalization diagnostic and follow-up costs',
    'Daycare procedures that no longer require a 24-hour hospital stay',
    'Ambulance charges, restoration benefits, and No Claim Bonus on claim-free renewals',
    'Annual preventive health checkups and potential tax deductions under applicable rules',
  ],
  exclusionsTitle: 'Waiting Periods & Policy Conditions to Check',
  exclusionItems: [
    'Initial 30-day waiting period (except accidental emergencies) and specific-illness waiting periods',
    'Pre-existing disease (PED) waiting period—typically 2 to 4 years depending on the plan',
    'Check room-rent caps, co-payment clauses, and disease-wise sub-limits before buying',
    'Cosmetic procedures, non-prescribed supplements, and experimental treatments are generally excluded',
  ],
  checklistTitle: 'Smart Tips Before Buying Health Insurance',
  checklistItems: [
    {
      title: 'Check Cashless Network Hospitals',
      description:
        'Verify that trusted multi-specialty hospitals near your home are included in the insurer’s cashless network list.',
    },
    {
      title: 'Avoid Restrictive Room-Rent Limits',
      description:
        'Plans without strict room-rent sub-limits help prevent proportionate deductions across your entire hospital bill.',
    },
    {
      title: 'Consider Sum Insured Restoration',
      description:
        'Restoration benefits automatically refill your sum insured if it gets exhausted during a policy year—valuable for family floaters.',
    },
    {
      title: 'Review Renewal & Portability Rules',
      description:
        'Look for lifelong renewability and keep complete medical disclosures ready so your waiting period credits remain intact.',
    },
  ],
  faqs: [
    {
      question: 'Should I choose an individual plan or a family floater?',
      answer:
        'A family floater is usually cost-effective for young families where members are less likely to claim simultaneously. For senior parents or members with existing medical conditions, a separate policy is often better.',
    },
    {
      question: 'What is cashless hospitalization?',
      answer:
        'At a network hospital, you present your health card/policy details and ID. After insurer pre-authorization, covered medical bills are settled directly with the hospital instead of you paying the full amount upfront.',
    },
    {
      question: 'Are pre-existing diseases covered?',
      answer:
        'Yes, pre-existing conditions disclosed at purchase are generally covered once you complete the policy’s pre-existing disease (PED) waiting period.',
    },
  ],
  relatedLinks: [
    { label: 'Explore Life Insurance', href: '/insurance/life' },
    { label: 'Explore Vehicle Insurance', href: '/insurance/vehicle' },
  ],
}

export default function HealthInsurancePage() {
  return <InsurancePageTemplate {...healthContent} />
}
