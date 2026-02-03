import { WeightLossCostResult, WeightLossCostInput } from '../logic/weightLossCostCalculations';

interface BreakdownTableProps {
    result: WeightLossCostResult;
    inputs: WeightLossCostInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const programLabels = {
        'in-person': 'In-person program',
        online: 'Online program',
        medical: 'Medical weight loss'
    };

    const lengthLabels = {
        '1month': '1 month',
        '3months': '3 months',
        '6months': '6 months',
        '12months': '12 months'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Program Type</td>
                        <td style={{ textAlign: 'right' }}>{programLabels[inputs.programType]}</td>
                    </tr>
                    <tr>
                        <td>Program Length</td>
                        <td style={{ textAlign: 'right' }}>{lengthLabels[inputs.programLength]}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Base Program Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.baseProgramCostLow)} – {formatCurrency(result.baseProgramCostHigh)}</td>
                    </tr>
                    {result.coachingCostHigh > 0 && (
                        <tr>
                            <td>Personal Coaching</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.coachingCostLow)} – {formatCurrency(result.coachingCostHigh)}</td>
                        </tr>
                    )}
                    {result.mealPlanCostHigh > 0 && (
                        <tr>
                            <td>Meal Plan</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.mealPlanCostLow)} – {formatCurrency(result.mealPlanCostHigh)}</td>
                        </tr>
                    )}
                    {result.prescriptionCostHigh > 0 && (
                        <tr>
                            <td>Prescription Medications</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.prescriptionCostLow)} – {formatCurrency(result.prescriptionCostHigh)}</td>
                        </tr>
                    )}
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.totalCostHigh <= 500 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Total Program Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Monthly Average</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.monthlyAverageLow)} – {formatCurrency(result.monthlyAverageHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
