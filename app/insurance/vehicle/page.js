import InsurancePageTemplate from '@/app/components/InsurancePageTemplate'

export const metadata = {
  title: 'Vehicle Insurance: Car & Two-Wheeler Coverage | FinSack',
  description:
    'Explore car and two-wheeler vehicle insurance options, compare third-party and comprehensive plans, add-ons, inclusions, and claim tips with FinSack.',
  keywords: [
    'vehicle insurance',
    'car insurance',
    'bike insurance',
    'third party insurance',
    'comprehensive motor insurance',
  ],
}

const vehicleContent = {
  eyebrow: 'Insurance',
  title: 'Vehicle Insurance',
  subtitle:
    'Protect your car, bike, or commercial vehicle against accidents, theft, natural calamities, and third-party liabilities with the right motor cover.',
  overviewTitle: 'What is Vehicle Insurance?',
  overviewDescription:
    'Vehicle insurance (motor insurance) is a contract between you and an insurer that protects you financially against physical damage to your vehicle, theft, and legal liability toward third parties. Under Indian motor laws, at least third-party liability insurance is mandatory for driving on public roads, while comprehensive policies extend coverage to own-damage, fire, floods, and optional add-ons.',
  plansTitle: 'Types of Vehicle Insurance Plans',
  plansSubtitle:
    'Choose coverage based on your vehicle age, daily usage, and the level of financial protection you need.',
  plans: [
    {
      title: 'Third-Party Liability Cover',
      description:
        'Mandatory basic cover protecting you against legal and financial liability for injury, death, or property damage caused to a third party.',
    },
    {
      title: 'Comprehensive Motor Policy',
      description:
        'Combines mandatory third-party liability with own-damage cover for accidents, theft, fire, riots, and natural disasters.',
    },
    {
      title: 'Standalone Own-Damage (OD)',
      description:
        'Designed for vehicle owners who already hold an active third-party policy and want extra protection for their own car or two-wheeler.',
    },
    {
      title: 'Add-On Covers',
      description:
        'Enhance protection with Zero Depreciation, Roadside Assistance, Engine Protector, Return to Invoice, and Consumables cover.',
    },
  ],
  coverageTitle: 'What is Typically Covered',
  coveredItems: [
    'Accidental damage to your insured car or two-wheeler due to collision or overturning',
    'Theft, burglary, fire, explosion, and malicious acts',
    'Natural calamities such as floods, cyclones, earthquakes, and landslides',
    'Third-party bodily injury, death, and third-party property damage',
    'Personal accident cover for the owner-driver as per policy limits',
  ],
  exclusionsTitle: 'What to Check & Common Exclusions',
  exclusionItems: [
    'Normal wear and tear, mechanical or electrical breakdown, and depreciation (unless covered via add-ons)',
    'Driving without a valid driving licence or under the influence of alcohol/intoxicants',
    'Using a private vehicle for commercial hire or outside permitted geographical limits',
    'Check Insured Declared Value (IDV), voluntary deductibles, and No Claim Bonus (NCB) eligibility',
  ],
  checklistTitle: 'Before Buying or Renewing Vehicle Insurance',
  checklistItems: [
    {
      title: 'Compare IDV & Deductibles',
      description:
        'Insured Declared Value (IDV) sets the maximum claim payout for total loss or theft. Balance a fair IDV with a deductible you are comfortable paying.',
    },
    {
      title: 'Preserve Your No Claim Bonus (NCB)',
      description:
        'Claim-free years earn a renewal discount of up to 50% on the own-damage premium. Renew on time so your accumulated NCB does not lapse.',
    },
    {
      title: 'Verify Cashless Garage Network',
      description:
        'Check whether authorized service centres and workshops near your home or regular commute offer cashless claim repairs.',
    },
    {
      title: 'Keep Documents Ready',
      description:
        'Keep your Registration Certificate (RC), previous policy copy, valid driving licence, and PUC certificate ready for faster issuance or renewal.',
    },
  ],
  faqs: [
    {
      question: 'Is vehicle insurance mandatory in India?',
      answer:
        'Yes. Under the Motor Vehicles Act, having at least a valid third-party liability policy is legally mandatory for every car and two-wheeler driven on public roads.',
    },
    {
      question: 'What is Zero Depreciation cover?',
      answer:
        'Zero Depreciation (bumper-to-bumper) is an add-on that ensures the insurer does not deduct depreciation on replaced plastic, rubber, nylon, or metal parts during a claim, subject to policy terms.',
    },
    {
      question: 'How does cashless claim settlement work?',
      answer:
        'When your vehicle is repaired at an insurer-affiliated network garage, the insurer settles approved repair bills directly with the garage, leaving you to pay only deductibles and non-covered items.',
    },
  ],
  relatedLinks: [
    { label: 'Explore Life Insurance', href: '/insurance/life' },
    { label: 'Explore Health Insurance', href: '/insurance/health' },
  ],
}

export default function VehicleInsurancePage() {
  return <InsurancePageTemplate {...vehicleContent} />
}
