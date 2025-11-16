'use client'

import { AuditFormData } from '@/lib/types'

interface Step3Props {
  formData: AuditFormData
  onBack: () => void
  onRunAudit: () => void
  loading: boolean
}

export default function Step3ReviewRun({
  formData,
  onBack,
  onRunAudit,
  loading,
}: Step3Props) {
  const { step1, step2 } = formData

  // Format industry for display
  const formatIndustry = (industry: string) => {
    return industry
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  // Format tools for display
  const formatTools = (tools: string[]) => {
    return tools
      .map((tool) =>
        tool
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ')
      )
      .join(', ')
  }

  // Format pain points for display
  const formatPainPoints = (points: string[]) => {
    return points
      .map((point) => point.charAt(0).toUpperCase() + point.slice(1))
      .join(', ')
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Review & Run Audit
        </h3>
        <p className="text-sm text-gray-600 mb-6">
          Review your information before we generate your AI automation audit.
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-gray-50 rounded-lg p-6 space-y-4 border border-gray-200">
        {/* Company Basics */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3">
            Company Basics
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Industry:</span>
              <p className="font-medium text-gray-900">
                {formatIndustry(step1.industry)}
              </p>
            </div>
            <div>
              <span className="text-gray-500">Team Size:</span>
              <p className="font-medium text-gray-900">{step1.teamSize}</p>
            </div>
            <div>
              <span className="text-gray-500">Revenue:</span>
              <p className="font-medium text-gray-900">{step1.revenueRange}</p>
            </div>
            <div>
              <span className="text-gray-500">Tools:</span>
              <p className="font-medium text-gray-900">
                {formatTools(step1.toolsUsed)}
              </p>
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-200"></div>

        {/* Workflows & Pain */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3">
            Workflows & Pain Points
          </h4>
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-gray-500">Repetitive Tasks:</span>
              <p className="font-medium text-gray-900 mt-1">
                {step2.repetitiveTasks}
              </p>
            </div>
            <div>
              <span className="text-gray-500">Pain Points:</span>
              <p className="font-medium text-gray-900">
                {formatPainPoints(step2.painPoints)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-500">Manual Hours/Week:</span>
                <p className="font-medium text-gray-900">
                  {step2.manualHoursPerWeek} hours
                </p>
              </div>
              <div>
                <span className="text-gray-500">Avg Hourly Cost:</span>
                <p className="font-medium text-gray-900">
                  ${step2.avgHourlyCost.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cost Estimate */}
      <div className="bg-accent-50 rounded-lg p-4 border border-accent-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-accent-700 font-medium">
              Estimated Weekly Manual Cost
            </p>
            <p className="text-2xl font-bold text-accent-900">
              ${(step2.manualHoursPerWeek * step2.avgHourlyCost).toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-accent-700 font-medium">
              Annual Cost
            </p>
            <p className="text-xl font-semibold text-accent-900">
              $
              {(
                step2.manualHoursPerWeek *
                step2.avgHourlyCost *
                52
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={onBack}
          disabled={loading}
          className="px-6 py-3 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={onRunAudit}
          disabled={loading}
          className="btn-primary flex-1"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Running Audit...
            </span>
          ) : (
            'Run AI Audit'
          )}
        </button>
      </div>
    </div>
  )
}
