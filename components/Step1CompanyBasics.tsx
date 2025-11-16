'use client'

import { Step1Data, Industry, RevenueRange, Tool } from '@/lib/types'

interface Step1Props {
  data: Step1Data
  onChange: (data: Step1Data) => void
  onNext: () => void
}

const industries: { value: Industry; label: string }[] = [
  { value: 'hotels', label: 'Hotels' },
  { value: 'clinics', label: 'Clinics' },
  { value: 'professional-services', label: 'Professional Services' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'other', label: 'Other' },
]

const revenueRanges: { value: RevenueRange; label: string }[] = [
  { value: '<$500k', label: '<$500k' },
  { value: '$500k-$2M', label: '$500k–$2M' },
  { value: '$2M-$10M', label: '$2M–$10M' },
  { value: '>$10M', label: '>$10M' },
]

const tools: { value: Tool; label: string }[] = [
  { value: 'google-workspace', label: 'Google Workspace' },
  { value: 'microsoft-365', label: 'Microsoft 365' },
  { value: 'pms', label: 'PMS' },
  { value: 'crm', label: 'CRM' },
  { value: 'excel', label: 'Excel' },
  { value: 'custom-software', label: 'Custom Software' },
  { value: 'other', label: 'Other' },
]

export default function Step1CompanyBasics({ data, onChange, onNext }: Step1Props) {
  const toggleTool = (tool: Tool) => {
    const newTools = data.toolsUsed.includes(tool)
      ? data.toolsUsed.filter((t) => t !== tool)
      : [...data.toolsUsed, tool]
    onChange({ ...data, toolsUsed: newTools })
  }

  const isValid = () => {
    return (
      data.industry !== '' &&
      data.teamSize > 0 &&
      data.revenueRange !== '' &&
      data.toolsUsed.length > 0
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Company Basics</h3>
        <p className="text-sm text-gray-600 mb-6">
          Tell us about your business to get tailored automation recommendations.
        </p>
      </div>

      {/* Industry */}
      <div>
        <label htmlFor="industry" className="label">
          Industry
        </label>
        <select
          id="industry"
          value={data.industry}
          onChange={(e) =>
            onChange({ ...data, industry: e.target.value as Industry })
          }
          className="input-field"
          required
        >
          <option value="">Select your industry</option>
          {industries.map((ind) => (
            <option key={ind.value} value={ind.value}>
              {ind.label}
            </option>
          ))}
        </select>
      </div>

      {/* Team Size */}
      <div>
        <label htmlFor="teamSize" className="label">
          Team Size
        </label>
        <input
          type="number"
          id="teamSize"
          value={data.teamSize || ''}
          onChange={(e) =>
            onChange({ ...data, teamSize: parseInt(e.target.value) || 0 })
          }
          className="input-field"
          placeholder="e.g., 25"
          min="1"
          required
        />
      </div>

      {/* Revenue Range */}
      <div>
        <label htmlFor="revenueRange" className="label">
          Annual Revenue Range
        </label>
        <select
          id="revenueRange"
          value={data.revenueRange}
          onChange={(e) =>
            onChange({ ...data, revenueRange: e.target.value as RevenueRange })
          }
          className="input-field"
          required
        >
          <option value="">Select revenue range</option>
          {revenueRanges.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {/* Tools Used */}
      <div>
        <label className="label">Tools Currently Used</label>
        <p className="text-xs text-gray-500 mb-3">Select all that apply</p>
        <div className="flex flex-wrap gap-2">
          {tools.map((tool) => {
            const isSelected = data.toolsUsed.includes(tool.value)
            return (
              <button
                key={tool.value}
                type="button"
                onClick={() => toggleTool(tool.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-accent-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tool.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Next Button */}
      <div className="pt-4">
        <button
          onClick={onNext}
          disabled={!isValid()}
          className="btn-primary w-full"
        >
          Continue to Step 2
        </button>
      </div>
    </div>
  )
}
