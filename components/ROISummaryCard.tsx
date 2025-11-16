'use client'

import { ROISummary } from '@/lib/types'

interface ROISummaryCardProps {
  summary: ROISummary
}

export default function ROISummaryCard({ summary }: ROISummaryCardProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="card bg-gradient-to-br from-accent-50 to-white border border-accent-100">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        ROI Summary
      </h3>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-white rounded-lg border border-accent-200">
          <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
            Total Hours Saved / Month
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {summary.totalHoursSavedPerMonth.toFixed(1)} hrs
          </p>
        </div>

        <div className="p-4 bg-white rounded-lg border border-accent-200">
          <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
            Total $ Saved / Month
          </p>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(summary.totalDollarSavingsPerMonth)}
          </p>
        </div>
      </div>

      {/* Top Quick Wins */}
      {summary.topQuickWins.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Top Quick Wins
          </h4>
          <div className="space-y-2">
            {summary.topQuickWins.map((win, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <span className="text-sm font-medium text-gray-900">
                  {index + 1}. {win.name}
                </span>
                <span className="text-sm font-semibold text-green-700">
                  {win.hoursSavedPerMonth.toFixed(1)} hrs/mo
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-2">
          <svg
            className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <p className="text-xs font-medium text-blue-800 mb-1">
              Recommendation
            </p>
            <p className="text-sm text-blue-700">{summary.recommendations}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
