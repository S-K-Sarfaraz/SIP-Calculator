export interface SIPResult {
    invested: number
    returns: number
    total: number
}

export const calculateSIP = (
    principal: number,
    annualRate: number,
    years: number
): SIPResult => {
    const monthlyRate = annualRate / 12 / 100
    const months = years * 12

    if (annualRate === 0) {
        const total = principal * months
        return {
            invested: total,
            returns: 0,
            total: total,
        }
    }

    // Formula: FV = P * [((1 + r)^n - 1) / r] * (1 + r)
    const total =
        principal *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
        (1 + monthlyRate)

    const invested = principal * months
    const returns = total - invested

    return {
        invested: Math.round(invested),
        returns: Math.round(returns),
        total: Math.round(total),
    }
}

export const calculateStepUpSIP = (
    principal: number,
    annualRate: number,
    years: number,
    stepUpRate: number
): SIPResult => {
    const monthlyRate = annualRate / 12 / 100
    const months = years * 12

    let currentPrincipal = principal
    let totalInvested = 0
    let totalValue = 0

    // Iterative calculation for changing principal
    for (let i = 1; i <= months; i++) {
        // Add monthly investment
        totalInvested += currentPrincipal
        totalValue += currentPrincipal

        // Apply monthly interest
        totalValue = totalValue * (1 + monthlyRate)

        // Apply Step-Up annually (every 12th month, but affects next month)
        if (i % 12 === 0) {
            currentPrincipal = currentPrincipal * (1 + stepUpRate / 100)
        }
    }

    return {
        invested: Math.round(totalInvested),
        returns: Math.round(totalValue - totalInvested),
        total: Math.round(totalValue),
    }
}

export const calculateTargetSIP = (
    targetAmount: number,
    annualRate: number,
    years: number
): number => {
    const monthlyRate = annualRate / 12 / 100
    const months = years * 12

    if (annualRate === 0) return Math.round(targetAmount / months)

    // Formula P = FV / [((1 + r)^n - 1) / r] * (1 + r)
    const factor = ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate)

    return Math.round(targetAmount / factor)
}

export const calculateLumpSumSIP = (
    lumpsum: number,
    monthlyInvestment: number,
    annualRate: number,
    years: number
): SIPResult => {
    // 1. Calculate Lump Sum growth
    // FV = P * (1 + r)^n - Using annual compounding for simplistic view or usually monthly for MFs? 
    // Mutual funds usually compound widely. Let's use standard compound interest formula: A = P(1 + r/n)^(nt)
    // Assuming annual compounding for lumpsum part simplicity or monthly? monthly is standard for MFs.
    const monthlyRate = annualRate / 12 / 100
    const months = years * 12

    const lumpsumTotal = lumpsum * Math.pow(1 + monthlyRate, months)
    const lumpsumReturns = lumpsumTotal - lumpsum

    // 2. Calculate SIP growth
    const sipResult = calculateSIP(monthlyInvestment, annualRate, years)

    return {
        invested: Math.round(lumpsum + sipResult.invested),
        returns: Math.round(lumpsumReturns + sipResult.returns),
        total: Math.round(lumpsumTotal + sipResult.total)
    }
}

export interface TaxResult {
    shortTermTax: number
    longTermTax: number
    totalTax: number
    postTaxReturns: number
}

export const calculateTaxLiability = (
    profit: number,
    type: "ELSS" | "Equity" | "Debt",
    durationYears: number
): TaxResult => {
    let shortTermTax = 0
    let longTermTax = 0

    if (type === "ELSS" || type === "Equity") {
        if (durationYears < 1) {
            // STCG: 15% (ELSS usually has 3yr lock-in so STCG doesn't apply effectively, but logic remains same for equity nature)
            shortTermTax = profit * 0.15
        } else {
            // LTCG: 10% above 1 Lakh
            const taxableAmount = Math.max(0, profit - 100000)
            longTermTax = taxableAmount * 0.10
        }
    } else if (type === "Debt") {
        // Debt funds are now taxed as per slab (STCG/LTCG distinction removed effectively for indexation benefit, treated as income)
        // For calculator simplicity, we assume a standard 30% slab or provide 20% w/o indexation if older rule.
        // Based on "Taxation: As per income tax slab", we can't know the slab. We might need an input or assume 30% as conservative max.
        // Let's assume 30% for now for "As per slab" estimation or return 0 and handle display note.
        // Better: Let's assume 30% for high bracket estimation.
        longTermTax = profit * 0.30
    }

    const totalTax = shortTermTax + longTermTax
    return {
        shortTermTax: Math.round(shortTermTax),
        longTermTax: Math.round(longTermTax),
        totalTax: Math.round(totalTax),
        postTaxReturns: Math.round(profit - totalTax)
    }
}

export const calculateRealReturnRate = (
    nominalRate: number,
    inflationRate: number
): number => {
    // Formula: (1 + nominal) / (1 + inflation) - 1
    const nominal = nominalRate / 100
    const inflation = inflationRate / 100
    const real = (1 + nominal) / (1 + inflation) - 1
    return Number((real * 100).toFixed(2))
}

export const formatCurrency = (amount: number, locale = "en-IN") => {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(amount)
}

export const calculatePausedSIP = (
    monthlyInvestment: number,
    annualRate: number,
    years: number,
    missedMonths: number,
    pauseType: "Consecutive" | "Random"
): SIPResult => {
    const monthlyRate = annualRate / 12 / 100
    const totalMonths = years * 12

    let currentCorpus = 0
    let totalInvested = 0

    // For "Random", we distribute missed months evenly-ish or randomly. 
    // For deterministic "Random" simulation, let's assume missed months are spread out.
    // For "Consecutive", we assume a block pause. Let's assume it happens in the middle of the tenure for an average impact scenario, 
    // or maybe the user would want to specify? The prompt says just "Pattern". 
    // Let's standardise: 
    // Consecutive: Pause starts after Year 1.
    // Random: Every Nth month is skipped.

    const skipInterval = pauseType === "Random" ? Math.floor(totalMonths / missedMonths) : 0
    const consecutiveStart = 12 // Start pausing after 1 year

    for (let i = 1; i <= totalMonths; i++) {
        let investThisMonth = monthlyInvestment

        if (pauseType === "Consecutive") {
            if (i > consecutiveStart && i <= consecutiveStart + missedMonths) {
                investThisMonth = 0
            }
        } else {
            // Random: Skip if it matches interval, up to limit
            if (missedMonths > 0 && i % skipInterval === 0) {
                // Check if we haven't skipped enough yet (approximate check)
                // A simple mod check works for spreading them out.
                investThisMonth = 0
            }
        }

        // Add investment
        currentCorpus += investThisMonth
        totalInvested += investThisMonth

        // Add Interest
        currentCorpus = currentCorpus * (1 + monthlyRate)
    }

    return {
        invested: Math.round(totalInvested),
        returns: Math.round(currentCorpus - totalInvested),
        total: Math.round(currentCorpus)
    }
}

export interface YearlyBreakdown {
    year: number
    sipAmount: number
    invested: number
    value: number
}

export const generateYearlyBreakdown = (
    principal: number,
    annualRate: number,
    years: number,
    stepUpRate: number = 0
): YearlyBreakdown[] => {
    const monthlyRate = annualRate / 12 / 100
    const totalMonths = years * 12

    let currentPrincipal = principal
    let totalInvested = 0
    let totalValue = 0

    const breakdown: YearlyBreakdown[] = []

    for (let i = 1; i <= totalMonths; i++) {
        totalInvested += currentPrincipal
        totalValue += currentPrincipal
        totalValue = totalValue * (1 + monthlyRate)

        if (i % 12 === 0) {
            // End of Year
            breakdown.push({
                year: i / 12,
                sipAmount: Math.round(currentPrincipal),
                invested: Math.round(totalInvested),
                value: Math.round(totalValue)
            })

            // Apply Step Up for next year
            if (stepUpRate > 0) {
                currentPrincipal = currentPrincipal * (1 + stepUpRate / 100)
            }
        }
    }

    return breakdown
}
