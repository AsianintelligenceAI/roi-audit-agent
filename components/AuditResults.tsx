'use client'

import { AuditResult } from '@/lib/types'
import AutomationIdeaCard from './AutomationIdeaCard'

interface AuditResultsProps {
  result: AuditResult
}

export default function AuditResults({ result }: AuditResultsProps) {
  return (
    <div className="space-y-8">
      {/* Company Snapshot */}
      <div className="card bg-gradient-to-br from-accent-50 to-white border border-accent-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Company Snapshot
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
              Industry
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {result.companySnapshot.industry}
            </p>
          </div>
          <div>
            <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
              Team Size
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {result.companySnapshot.teamSize}
            </p>
          </div>
          <div>
            <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
              Revenue
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {result.companySnapshot.revenueRange}
            </p>
          </div>
          <div>
            <p className="text-xs text-accent-700 font-medium uppercase tracking-wide mb-1">
              Manual Hours
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {result.companySnapshot.currentWeeklyManualHours} hrs/wk
            </p>
          </div>
        </div>
      </div>

      {/* Automation Ideas Header */}
      <div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          Recommended Automation Ideas
        </h3>
        <p className="text-gray-600">
          We've identified {result.automationIdeas.length} automation opportunities
          for your business. Click on any idea to send it to the ROI Calculator.
        </p>
      </div>

      {/* Automation Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {result.automationIdeas.map((idea, index) => (
          <AutomationIdeaCard key={index} idea={idea} />
        ))}
      </div>
    </div>
  )
}
