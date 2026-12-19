export const SECURED_CREDIT_CARDS = [
  {
    id: 'idfc-wow-fd-card',
    title: 'IDFC WOW FD Credit Card',
    logo: '/cards/idfc-wow-fd-card.png',
    tag: 'No CIBIL Required',
    subtitle:
      'Fixed deposit-backed IDFC FIRST WOW! credit card with zero joining fee and instant virtual issuance.',
    highlights: ['FD Backed', 'Zero Joining Fee', 'Credit Builder'],
    applyUrl:
      'https://trackingv3.linkredirect.in/visitretailer/2565?id=742535&shareid=wntdMca',
    isExternal: true,
  },
  {
    id: 'sbm-zet-fd-card',
    title: 'SBM Zet FD Credit Card',
    logo: '/cards/sbm-zet-fd-card.png',
    tag: 'Credit Builder',
    subtitle:
      'Secured FD credit card powered by SBM Bank & ZET to generate and boost your CIBIL score.',
    highlights: ['UPI Enabled', 'Lifetime Free', 'FD Interest'],
    applyUrl:
      'https://trackingv3.linkredirect.in/visitretailer/3015?id=742535&shareid=3OhUQTK',
    isExternal: true,
  },
]

const UNSECURED_CREDIT_CARDS = [
  {
    id: 'axis-neo',
    title: 'AXIS NEO Credit Card',
    logo: 'https://media.banksathi.com/advisors/products/logo/etK8IIZYPs7x0MITWAPcgGD0xtOFvB4O1mwjHHqS.png',
    tag: 'Lifetime Free • 650+ Score',
    subtitle: 'Lifetime free card with 40% off on Zomato and 10% off on BookMyShow, Blinkit & Myntra.',
    highlights: ['₹0 Joining Fee', 'Shopping', 'Movies & Dining'],
    applyUrl: '/product/credit-card',
    isExternal: false,
    minScore: 650,
  },
  {
    id: 'hdfc-pixel-play',
    title: 'HDFC PIXEL Play Credit Card',
    logo: 'https://media.banksathi.com/advisors/products/logo/V01Hc1p3OFVpdi8yY2ZCd0FZb01jTFdIYnZMUWhaSlo5OURITWNwYmR6OD0_3D.jpg',
    tag: 'Cashback • 700+ Score',
    subtitle: '5% Cashback on SmartBuy with customizable lifestyle rewards and lifetime free benefits.',
    highlights: ['5% Cashback', 'Lifetime Free', 'Digital Card'],
    applyUrl: '/product/credit-card',
    isExternal: false,
    minScore: 700,
  },
  {
    id: 'flipkart-axis',
    title: 'Flipkart Axis Bank Credit Card',
    logo: 'https://media.banksathi.com/advisors/products/logo/GAwrGESPoBEc9xrJmLntT3lx39YjCaGiRpIIPyw1.png',
    tag: 'Top Rewards • 750+ Score',
    subtitle: 'Unlimited 5% cashback on Flipkart plus 4 complimentary domestic lounge visits.',
    highlights: ['5% Flipkart Cashback', 'Lounge Access', 'Welcome Benefits'],
    applyUrl: '/product/credit-card',
    isExternal: false,
    minScore: 750,
  },
  {
    id: 'airtel-axis',
    title: 'Airtel Axis Bank Credit Card',
    logo: 'https://media.banksathi.com/advisors/products/logo/ZFVmR1F1ZS9sZ2ZqLzM4ODk2UElkRUpWRGlHL1VaWklJYzdsSXN2b1h2UT0_3D.png',
    tag: 'Utility & Dining • 730+ Score',
    subtitle: 'Instant approval with high cashback on Airtel bills, utilities, and dining merchants.',
    highlights: ['Utility Cashback', 'Instant Approval', 'Dining'],
    applyUrl: '/product/credit-card',
    isExternal: false,
    minScore: 730,
  },
]

const PERSONAL_LOAN_OFFERS = [
  {
    id: 'incred-pl',
    title: 'InCred Personal Loan',
    logo: 'https://media.banksathi.com/advisors/products/logo/o6gT8YEWDusC9T12sx2VW2LDwwdqe5l3CA5EAcTB.jpg',
    tag: 'Up to ₹15 Lakhs • 720+ Score',
    subtitle: '100% digital & paperless loan with disbursal in as fast as 15 minutes and zero collateral.',
    highlights: ['Up to ₹15L', 'Up to 60 Months', 'Fast Disbursal'],
    applyUrl: '/loan/personal-loan',
    minScore: 720,
  },
  {
    id: 'payme-pl',
    title: 'PayMe Personal Loan',
    logo: 'https://media.banksathi.com/advisors/products/logo/NUF1VEJGTFExR285ZDJjZlJ5ZitiT1ROQVcrK3FYR3ZqbXZnTlI3aWYvTT0_3D.png',
    tag: 'Up to ₹5 Lakhs • 650+ Score',
    subtitle: 'Instant personal loan with minimal documentation and quick 100% online approval.',
    highlights: ['Up to ₹5L', 'Minimal Docs', '100% Digital'],
    applyUrl: '/loan/personal-loan',
    minScore: 650,
  },
  {
    id: 'nira-pl',
    title: 'NIRA Personal Loan',
    logo: 'https://media.banksathi.com/advisors/products/logo/1648285276go-min.png',
    tag: 'Up to ₹1 Lakh • 600+ Score',
    subtitle: 'Fast personal loan up to ₹1 lakh in 3 easy steps for salaried & emerging credit profiles.',
    highlights: ['Up to ₹1L', 'Easy Approval', 'Flexible EMI'],
    applyUrl: '/loan/personal-loan',
    minScore: 580,
  },
  {
    id: 'instamoney-pl',
    title: 'InstaMoney Personal Loan',
    logo: 'https://media.banksathi.com/advisors/products/logo/GzDovcsLhuoPVqE5a4iZRPF54LVTlxlUOLJUpdym.jpg',
    tag: 'Up to ₹1 Lakh • Flexible',
    subtitle: 'Quick cash disbursed within hours directly to your bank account with simple digital KYC.',
    highlights: ['Fast Disbursal', 'Direct Transfer', 'Digital KYC'],
    applyUrl: '/loan/personal-loan',
    minScore: 550,
  },
]

export const SECURED_CIBIL_BUILDER_STEPS = [
  {
    step: '01',
    title: 'FD-Backed Secured Credit Card lein',
    description:
      'Agar aapka CIBIL score nahi hai (NH/-1) ya score kam hai, to bina income proof ke chhoti Fixed Deposit (FD) par IDFC WOW ya SBM Zet FD Credit Card apply karein.',
  },
  {
    step: '02',
    title: 'Credit Limit ka 30% se kam use karein',
    description:
      'Apni credit limit ka sirf 10%–30% hi monthly kharch karein (low credit utilization). Isse credit bureaus ko responsible usage ka strong signal milta hai.',
  },
  {
    step: '03',
    title: 'Due Date se pehle 100% bill pay karein',
    description:
      'Har mahine minimum due ki jagah total bill amount time par pay karein. On-time payment history CIBIL score ka sabse bada factor (35% weightage) hota hai.',
  },
  {
    step: '04',
    title: '3–6 Months me CIBIL Score generate & boost hoga',
    description:
      'Bank har mahine aapka repayment data Equifax/CIBIL ko report karta hai. 3 se 6 mahine ke regular use ke baad aapka strong CIBIL score (720–750+) ban jata hai.',
  },
]

export function getCibilEligibilityProfile(scoreData) {
  const rawScore = Number(scoreData?.score)
  const hasScore = Number.isFinite(rawScore) && rawScore >= 300

  if (!hasScore) {
    return {
      hasScore: false,
      score: null,
      band: 'none',
      eligibilityBadge: 'No CIBIL History • Start with Secured Card',
      badgeClass:
        'bg-amber-100 text-amber-800 border-amber-200 [html.dark_&]:bg-amber-950/60 [html.dark_&]:text-amber-300 [html.dark_&]:border-amber-800/60',
      headline: 'No CIBIL Score? Build Your Credit Profile with Secured Cards',
      summary:
        'Abhi aapke account me koi CIBIL score available nahi hai. Pehle apna CIBIL score check karein — ya agar aap new-to-credit hain, to FD-backed Secured Credit Card se aasani se apna CIBIL score generate kar sakte hain.',
      creditCards: SECURED_CREDIT_CARDS,
      personalLoans: [],
      showSecuredBuilderGuide: true,
    }
  }

  if (rawScore >= 750) {
    return {
      hasScore: true,
      score: rawScore,
      band: 'excellent',
      eligibilityBadge: `High Eligibility (${rawScore} • Excellent)`,
      badgeClass:
        'bg-emerald-100 text-emerald-800 border-emerald-200 [html.dark_&]:bg-emerald-950/60 [html.dark_&]:text-emerald-300 [html.dark_&]:border-emerald-800/60',
      headline: 'You Qualify for Top Unsecured Credit Cards & Low-Rate Loans',
      summary:
        'Aapka CIBIL score Excellent category (750+) me hai. Aap premium cashback credit cards aur high-amount personal loans ke liye sabse behtar interest rates par eligible hain.',
      creditCards: UNSECURED_CREDIT_CARDS,
      personalLoans: PERSONAL_LOAN_OFFERS.slice(0, 3),
      showSecuredBuilderGuide: false,
    }
  }

  if (rawScore >= 650) {
    return {
      hasScore: true,
      score: rawScore,
      band: 'good',
      eligibilityBadge: `Good Eligibility (${rawScore} • Good)`,
      badgeClass:
        'bg-blue-100 text-blue-800 border-blue-200 [html.dark_&]:bg-blue-950/60 [html.dark_&]:text-blue-300 [html.dark_&]:border-blue-800/60',
      headline: 'Eligible for Lifetime-Free Credit Cards & Instant Personal Loans',
      summary:
        'Aapka CIBIL score Good range (650–749) me hai. Aap standard unsecured credit cards aur instant personal loans ke liye eligible hain. 750+ score pahunchane ke liye utilization 30% se kam rakhein.',
      creditCards: UNSECURED_CREDIT_CARDS.filter((c) => c.minScore <= 730),
      personalLoans: PERSONAL_LOAN_OFFERS.filter((l) => l.minScore <= 720),
      showSecuredBuilderGuide: false,
    }
  }

  if (rawScore >= 550) {
    return {
      hasScore: true,
      score: rawScore,
      band: 'fair',
      eligibilityBadge: `Fair Eligibility (${rawScore} • Rebuild Recommended)`,
      badgeClass:
        'bg-amber-100 text-amber-800 border-amber-200 [html.dark_&]:bg-amber-950/60 [html.dark_&]:text-amber-300 [html.dark_&]:border-amber-800/60',
      headline: 'Recommended: Credit-Builder FD Cards & Flexible Personal Loans',
      summary:
        'Aapka CIBIL score Fair range (550–649) me hai. Unsecured cards par approval mushkil ho sakta hai, isliye Secured FD Credit Cards aur small-ticket digital loans sabse safe aur best option hain.',
      creditCards: SECURED_CREDIT_CARDS,
      personalLoans: PERSONAL_LOAN_OFFERS.filter((l) => l.minScore <= 600),
      showSecuredBuilderGuide: true,
    }
  }

  return {
    hasScore: true,
    score: rawScore,
    band: 'low',
    eligibilityBadge: `Low Score (${rawScore}) • Secured Card Recommended`,
    badgeClass:
      'bg-red-100 text-red-800 border-red-200 [html.dark_&]:bg-red-950/60 [html.dark_&]:text-red-300 [html.dark_&]:border-red-800/60',
    headline: 'Rebuild Your CIBIL Score with FD-Backed Secured Credit Cards',
    summary:
      'Abhi aapka CIBIL score 550 se kam hai, isliye unsecured loans/cards reject ho sakte hain. Secured FD Credit Card use karke 3–6 mahine me apna score 700+ tak improve karein.',
    creditCards: SECURED_CREDIT_CARDS,
    personalLoans: [],
    showSecuredBuilderGuide: true,
  }
}

export function calculateAgeFromDob(dob) {
  if (!dob || typeof dob !== 'string') return null
  const parsed = new Date(dob)
  if (Number.isNaN(parsed.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - parsed.getFullYear()
  const monthDiff = today.getMonth() - parsed.getMonth()
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < parsed.getDate())
  ) {
    age -= 1
  }
  return age >= 18 && age <= 100 ? age : null
}

function getLoanRule(title = '') {
  const name = title.toLowerCase()
  if (name.includes('incred')) {
    return { minScore: 720, minIncome: 25000, maxAmount: 1500000, tag: 'High Limit • Up to ₹15L' }
  }
  if (name.includes('payme')) {
    return { minScore: 650, minIncome: 20000, maxAmount: 500000, tag: 'Up to ₹5L • Minimal Docs' }
  }
  if (name.includes('fatak')) {
    return { minScore: 620, minIncome: 15000, maxAmount: 200000, tag: 'Instant Credit Line' }
  }
  if (name.includes('nira')) {
    return { minScore: 580, minIncome: 15000, maxAmount: 100000, tag: 'Up to ₹1L • Easy Approval' }
  }
  if (name.includes('instamoney')) {
    return { minScore: 550, minIncome: 12000, maxAmount: 100000, tag: 'Fast Disbursal • 2 Hours' }
  }
  return { minScore: 650, minIncome: 20000, maxAmount: 500000, tag: '100% Digital Loan' }
}

function getCardRule(title = '', joiningFee = '0') {
  const name = title.toLowerCase()
  if (name.includes('flipkart')) {
    return { minScore: 730, minIncome: 25000, tag: '5% Flipkart Cashback' }
  }
  if (name.includes('airtel')) {
    return { minScore: 720, minIncome: 25000, tag: 'Utility & Dining Cashback' }
  }
  if (name.includes('pixel')) {
    return { minScore: 700, minIncome: 25000, tag: '5% SmartBuy • Lifetime Free' }
  }
  if (name.includes('neo')) {
    return { minScore: 650, minIncome: 18000, tag: 'Lifetime Free Card' }
  }
  if (name.includes('kotak')) {
    return { minScore: 680, minIncome: 22000, tag: 'Travel & Rewards' }
  }
  if (name.includes('bajaj') || name.includes('emi')) {
    return { minScore: 650, minIncome: 15000, tag: 'No-Cost EMI Card' }
  }
  return {
    minScore: Number(joiningFee) === 0 ? 650 : 700,
    minIncome: 20000,
    tag: Number(joiningFee) === 0 ? 'Lifetime Free' : 'Rewards & Cashback',
  }
}

export function filterEligibleProducts({
  monthlyIncome = 0,
  availableEmi = 0,
  eligibleLoanAmount = 0,
  employmentType = 'salaried',
  age = 28,
  cibilScore = null,
  personalLoanProducts = [],
  creditCardProducts = [],
}) {
  const income = Number(monthlyIncome) || 0
  const numericAge = Number(age) || 28
  const numericScore =
    cibilScore !== null && cibilScore !== '' && Number.isFinite(Number(cibilScore))
      ? Number(cibilScore)
      : null

  const ageValid =
    employmentType === 'self-employed'
      ? numericAge >= 23 && numericAge <= 65
      : numericAge >= 21 && numericAge <= 58

  const hasScore = numericScore !== null && numericScore >= 300
  const effectiveScore = hasScore ? numericScore : 0

  // 1. Filter Personal Loans
  const loanSource =
    Array.isArray(personalLoanProducts) && personalLoanProducts.length > 0
      ? personalLoanProducts.map((p) => ({
          id: String(p.productId || p.id || p.title),
          title: p.title,
          logo: p.logo,
          subtitle: p.sub_title || '',
          applyUrl: p.applyKey
            ? `https://leads.banksathi.com/?h=${p.applyKey}`
            : '/loan/personal-loan',
          isExternal: Boolean(p.applyKey),
        }))
      : PERSONAL_LOAN_OFFERS.map((p) => ({ ...p, isExternal: false }))

  let matchedLoans = []
  let loanStatusMessage = ''

  if (!ageValid) {
    loanStatusMessage =
      employmentType === 'self-employed'
        ? 'Self-employed personal loans ke liye age 23 se 65 years ke beech honi chahiye.'
        : 'Salaried personal loans ke liye age 21 se 58 years ke beech honi chahiye.'
  } else if (availableEmi <= 0 || eligibleLoanAmount < 10000) {
    loanStatusMessage =
      'Aapki existing EMIs FOIR limit ke barabar ya zyada hain, isliye abhi naye personal loan ki EMI room nahi ban rahi.'
  } else if (!hasScore) {
    loanStatusMessage =
      'Aapka CIBIL score abhi check/available nahi hai. Pehle free CIBIL score check karein ya Secured Credit Card se credit history banayein.'
  } else if (effectiveScore < 550) {
    loanStatusMessage = `Aapka CIBIL score (${effectiveScore}) 550 se kam hai, isliye unsecured personal loan approval mushkil hai. Pehle Secured FD Card se score improve karein.`
  } else {
    matchedLoans = loanSource
      .map((loan) => {
        const rule = getLoanRule(loan.title)
        return {
          ...loan,
          rule,
        }
      })
      .filter(
        ({ rule }) =>
          effectiveScore >= rule.minScore && income >= rule.minIncome
      )
      .map((loan) => ({
        ...loan,
        tag: loan.rule.tag,
        matchReason: `Eligible • Min Income ₹${loan.rule.minIncome.toLocaleString('en-IN')} & CIBIL ${loan.rule.minScore}+`,
      }))

    if (matchedLoans.length === 0) {
      loanStatusMessage =
        'Entered monthly income aur CIBIL score ke base par abhi koi unsecured personal loan match nahi hua. Minimum ₹15,000 income aur 550+ CIBIL score zaroori hai.'
    }
  }

  // 2. Filter Credit Cards using the SAME profile data
  const cardSource =
    Array.isArray(creditCardProducts) && creditCardProducts.length > 0
      ? creditCardProducts.map((c) => ({
          id: String(c.productId || c.id || c.title),
          title: c.title,
          logo: c.logo,
          subtitle: Array.isArray(c.card_detail)
            ? c.card_detail.slice(0, 2).join(' • ')
            : c.sub_title || '',
          highlights: Array.isArray(c.main_benefits) ? c.main_benefits.slice(0, 3) : [],
          joiningFee: c.joiningFee || '0',
          applyUrl: c.applyKey
            ? `https://leads.banksathi.com/?h=${c.applyKey}`
            : '/product/credit-card',
          isExternal: Boolean(c.applyKey),
        }))
      : UNSECURED_CREDIT_CARDS.map((c) => ({
          ...c,
          joiningFee: '0',
          isExternal: false,
        }))

  let matchedCards = []
  let showSecuredCards = false

  if (!hasScore || effectiveScore < 650 || income < 15000 || !ageValid) {
    showSecuredCards = true
    matchedCards = SECURED_CREDIT_CARDS.map((card) => ({
      ...card,
      matchReason: !hasScore
        ? 'No CIBIL Score Required • Instant FD Card'
        : 'Best to Build / Improve CIBIL Score',
    }))
  } else {
    matchedCards = cardSource
      .map((card) => {
        const rule = getCardRule(card.title, card.joiningFee)
        return { ...card, rule }
      })
      .filter(
        ({ rule }) =>
          effectiveScore >= rule.minScore && income >= rule.minIncome
      )
      .map((card) => ({
        ...card,
        tag: card.rule.tag,
        matchReason: `Eligible • CIBIL ${card.rule.minScore}+ & Income ₹${card.rule.minIncome.toLocaleString('en-IN')}+`,
      }))

    if (matchedCards.length === 0) {
      showSecuredCards = true
      matchedCards = SECURED_CREDIT_CARDS.map((card) => ({
        ...card,
        matchReason: 'Best Match for Your Current Income & Profile',
      }))
    }
  }

  return {
    hasScore,
    cibilScore: hasScore ? effectiveScore : null,
    ageValid,
    matchedLoans,
    loanStatusMessage,
    matchedCards,
    showSecuredCards,
  }
}
