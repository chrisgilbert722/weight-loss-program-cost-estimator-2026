import { WeightLossCostResult } from '../logic/weightLossCostCalculations';

interface ResultsPanelProps {
    result: WeightLossCostResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const bgColor = result.totalCostHigh <= 500 ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Estimated Total Program Cost</h2>
            <div className="hero-number">
                {formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}
            </div>
            <div className="hero-label">your estimated weight loss program cost</div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.monthlyAverageLow)} – {formatCurrency(result.monthlyAverageHigh)}</div>
                    <div className="stat-label">Monthly Average</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.baseProgramCostLow)} – {formatCurrency(result.baseProgramCostHigh)}</div>
                    <div className="stat-label">Base Program</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.prescriptionCostLow)} – {formatCurrency(result.prescriptionCostHigh)}</div>
                    <div className="stat-label">Prescription</div>
                </div>
            </div>
        </div>
    );
}
