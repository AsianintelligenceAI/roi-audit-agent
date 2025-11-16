'use client'

import { AutomationIdea } from '@/lib/types'
import { useAppStore } from '@/lib/store/useAppStore'

interface AutomationIdeaCardProps {
  idea: AutomationIdea
}

export default function AutomationIdeaCard({ idea }: AutomationIdeaCardProps) {
  const { setCurrentView, addAutomationIdea } = useAppStore()

  const handleSendToROI = () => {
    addAutomationIdea(idea)
    setCurrentView('roi')
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-gray-900 mb-1">
            {idea.name}
          </h4>
          <p className="text-sm text-accent-600 font-medium">
            {idea.department}
          </p>
        </div>
        <div className="ml-4 px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold">
          {idea.estimatedHoursPerWeek} hrs/wk
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4">{idea.description}</p>

      {/* Business Case */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <p className="text-xs font-medium text-gray-700 mb-1">Business Case</p>
        <p className="text-sm text-gray-600">{idea.businessCase}</p>
      </div>

      {/* Systems Involved */}
      <div className="mb-4">
        <p className="text-xs font-medium text-gray-700 mb-2">
          Systems Involved
        </p>
        <div className="flex flex-wrap gap-2">
          {idea.systemsInvolved.map((system, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
            >
              {system}
            </span>
          ))}
        </div>
      </div>

      {/* Risk Notes */}
      {idea.riskNotes && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-2">
            <svg
              className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <p className="text-xs font-medium text-yellow-800">
                Risk Considerations
              </p>
              <p className="text-xs text-yellow-700 mt-1">{idea.riskNotes}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={handleSendToROI}
        className="w-full px-4 py-2 bg-accent-600 text-white rounded-lg font-medium hover:bg-accent-700 transition-colors flex items-center justify-center gap-2"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7l5 5m0 0l-5 5m5-5H6"
          />
        </svg>
        Send to ROI Calculator
      </button>
    </div>
  )
}
