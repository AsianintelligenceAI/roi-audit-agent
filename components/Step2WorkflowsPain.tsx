'use client'

import { Step2Data, PainPoint } from '@/lib/types'

interface Step2Props {
  data: Step2Data
  onChange: (data: Step2Data) => void
  onNext: () => void
  onBack: () => void
}

const painPoints: { value: PainPoint; label: string }[] = [
  { value: 'leads', label: 'Leads' },
  { value: 'onboarding', label: 'Onboarding' },
  { value: 'reporting', label: 'Reporting' },
  { value: 'billing', label: 'Billing' },
  { value: 'support', label: 'Support' },
  { value: 'other', label: 'Other' },
]

export default function Step2WorkflowsPain({
  data,
  onChange,
  onNext,
  onBack,
}: Step2Props) {
  const togglePainPoint = (point: PainPoint) => {
    const newPainPoints = data.painPoints.includes(point)
      ? data.painPoints.filter((p) => p !== point)
      : [...data.painPoints, point]
    onChange({ ...data, painPoints: newPainPoints })
  }

  const isValid = () => {
    return (
      data.repetitiveTasks.trim() !== '' &&
      data.painPoints.length > 0 &&
      data.manualHoursPerWeek > 0 &&
      data.avgHourlyCost > 0
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Workflows & Pain Points
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Help us understand where automation can make the biggest impact.
        </p>
      </div>

      {/* Repetitive Tasks */}
      <div>
        <label htmlFor="repetitiveTasks" className="label">
          What are the 3 most repetitive tasks your team does every week?
        </label>
        <textarea
          id="repetitiveTasks"
          value={data.repetitiveTasks}
          onChange={(e) =>
            onChange({ ...data, repetitiveTasks: e.target.value })
          }
          className="input-field min-h-[120px] resize-y"
          placeholder="e.g., Data entry, responding to customer emails, generating reports..."
          required
        />
      </div>

      {/* Pain Points */}
      <div>
        <label className="label">Where do things slip through the cracks?</label>
        <p className="text-xs text-gray-500 mb-3">Select all that apply</p>
        <div className="flex flex-wrap gap-2">
          {painPoints.map((point) => {
            const isSelected = data.painPoints.includes(point.value)
            return (
              <button
                key={point.value}
                type="button"
                onClick={() => togglePainPoint(point.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-accent-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {point.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Manual Hours Per Week */}
      <div>
        <label htmlFor="manualHours" className="label">
          Roughly how many hours per week are spent on manual admin?
        </label>
        <div className="space-y-3">
          <input
            type="range"
            id="manualHours"
            min="0"
            max="160"
            step="5"
            value={data.manualHoursPerWeek}
            onChange={(e) =>
              onChange({
                ...data,
                manualHoursPerWeek: parseInt(e.target.value),
              })
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent-600"
          />
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">0 hours</span>
            <span className="text-lg font-semibold text-accent-600">
              {data.manualHoursPerWeek} hours/week
            </span>
            <span className="text-sm text-gray-600">160 hours</span>
          </div>
        </div>
      </div>

      {/* Average Hourly Cost */}
      <div>
        <label htmlFor="avgHourlyCost" className="label">
          Average hourly cost of staff doing this work
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            id="avgHourlyCost"
            value={data.avgHourlyCost || ''}
            onChange={(e) =>
              onChange({
                ...data,
                avgHourlyCost: parseFloat(e.target.value) || 0,
              })
            }
            className="input-field pl-8"
            placeholder="e.g., 35"
            min="1"
            step="0.01"
            required
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!isValid()}
          className="btn-primary flex-1"
        >
          Continue to Review
        </button>
      </div>
    </div>
  )
}
