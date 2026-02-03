export interface WeightLossCostInput {
    programType: 'in-person' | 'online' | 'medical';
    programLength: '1month' | '3months' | '6months' | '12months';
    coaching: 'no' | 'yes';
    mealPlan: 'no' | 'yes';
    prescription: 'no' | 'yes';
}

export interface WeightLossCostResult {
    baseProgramCostLow: number;
    baseProgramCostHigh: number;
    coachingCostLow: number;
    coachingCostHigh: number;
    mealPlanCostLow: number;
    mealPlanCostHigh: number;
    prescriptionCostLow: number;
    prescriptionCostHigh: number;
    totalCostLow: number;
    totalCostHigh: number;
    monthlyAverageLow: number;
    monthlyAverageHigh: number;
}

export const defaultValues: WeightLossCostInput = {
    programType: 'online',
    programLength: '3months',
    coaching: 'no',
    mealPlan: 'no',
    prescription: 'no'
};

export function calculateWeightLossCost(input: WeightLossCostInput): WeightLossCostResult {
    // Base monthly costs by program type
    const monthlyBaseCosts = {
        'in-person': { low: 150, high: 400 },
        online: { low: 30, high: 100 },
        medical: { low: 200, high: 500 }
    };

    // Program length in months
    const lengthMonths = {
        '1month': 1,
        '3months': 3,
        '6months': 6,
        '12months': 12
    };

    // Coaching add-on (monthly)
    const coachingCosts = {
        no: { low: 0, high: 0 },
        yes: { low: 100, high: 300 }
    };

    // Meal plan add-on (monthly)
    const mealPlanCosts = {
        no: { low: 0, high: 0 },
        yes: { low: 150, high: 400 }
    };

    // Prescription support (monthly)
    const prescriptionCosts = {
        no: { low: 0, high: 0 },
        yes: { low: 200, high: 600 }
    };

    const months = lengthMonths[input.programLength];

    // Calculate base program cost
    const baseProgramCostLow = monthlyBaseCosts[input.programType].low * months;
    const baseProgramCostHigh = monthlyBaseCosts[input.programType].high * months;

    // Calculate add-on costs
    const coachingCostLow = coachingCosts[input.coaching].low * months;
    const coachingCostHigh = coachingCosts[input.coaching].high * months;

    const mealPlanCostLow = mealPlanCosts[input.mealPlan].low * months;
    const mealPlanCostHigh = mealPlanCosts[input.mealPlan].high * months;

    const prescriptionCostLow = prescriptionCosts[input.prescription].low * months;
    const prescriptionCostHigh = prescriptionCosts[input.prescription].high * months;

    // Calculate totals
    const totalCostLow = baseProgramCostLow + coachingCostLow + mealPlanCostLow + prescriptionCostLow;
    const totalCostHigh = baseProgramCostHigh + coachingCostHigh + mealPlanCostHigh + prescriptionCostHigh;

    // Calculate monthly average
    const monthlyAverageLow = Math.round(totalCostLow / months);
    const monthlyAverageHigh = Math.round(totalCostHigh / months);

    return {
        baseProgramCostLow: Math.round(baseProgramCostLow),
        baseProgramCostHigh: Math.round(baseProgramCostHigh),
        coachingCostLow: Math.round(coachingCostLow),
        coachingCostHigh: Math.round(coachingCostHigh),
        mealPlanCostLow: Math.round(mealPlanCostLow),
        mealPlanCostHigh: Math.round(mealPlanCostHigh),
        prescriptionCostLow: Math.round(prescriptionCostLow),
        prescriptionCostHigh: Math.round(prescriptionCostHigh),
        totalCostLow: Math.round(totalCostLow),
        totalCostHigh: Math.round(totalCostHigh),
        monthlyAverageLow,
        monthlyAverageHigh
    };
}
