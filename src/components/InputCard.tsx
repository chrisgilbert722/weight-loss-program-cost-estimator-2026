import { WeightLossCostInput } from '../logic/weightLossCostCalculations';

interface InputCardProps {
    inputs: WeightLossCostInput;
    onInputChange: (newInputs: Partial<WeightLossCostInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="programType">Program Type</label>
            <select
                id="programType"
                value={inputs.programType}
                onChange={(e) => onInputChange({ programType: e.target.value as WeightLossCostInput['programType'] })}
            >
                <option value="online">Online program</option>
                <option value="in-person">In-person program</option>
                <option value="medical">Medical weight loss</option>
            </select>

            <label htmlFor="programLength">Program Length</label>
            <select
                id="programLength"
                value={inputs.programLength}
                onChange={(e) => onInputChange({ programLength: e.target.value as WeightLossCostInput['programLength'] })}
            >
                <option value="1month">1 month</option>
                <option value="3months">3 months</option>
                <option value="6months">6 months</option>
                <option value="12months">12 months</option>
            </select>

            <label htmlFor="coaching">Coaching Included</label>
            <select
                id="coaching"
                value={inputs.coaching}
                onChange={(e) => onInputChange({ coaching: e.target.value as WeightLossCostInput['coaching'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="mealPlan">Meal Plan Included</label>
            <select
                id="mealPlan"
                value={inputs.mealPlan}
                onChange={(e) => onInputChange({ mealPlan: e.target.value as WeightLossCostInput['mealPlan'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="prescription">Prescription Support</label>
            <select
                id="prescription"
                value={inputs.prescription}
                onChange={(e) => onInputChange({ prescription: e.target.value as WeightLossCostInput['prescription'] })}
            >
                <option value="no">No</option>
                <option value="yes">Yes (e.g., GLP-1 medications)</option>
            </select>
        </div>
    );
}
