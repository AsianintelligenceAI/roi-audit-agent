'use client'

import { ROIMetrics } from '@/lib/types'
import MatrixVisualization from './MatrixVisualization'

interface ROIResultsProps {
  data: ROIMetrics
}

export default function ROIResults({ data }: ROIResultsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatPercent = (value: number) => {
    return `${value.toFixed(0)}%`
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics Card */}
      <div className="card">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          ROI Analysis
        </h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Monthly Savings */}
          <div className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 rounded-lg border border-accent-200">
            <p className="text-sm font-medium text-accent-700 mb-1">
              Monthly Savings
            </p>
            <p className="text-2xl font-bold text-accent-900">
              {formatCurrency(data.monthlySavings)}
            </p>
          </div>

          {/* Annual Savings */}
          <div className="p-4 bg-gradient-to-br from-accent-50 to-accent-100 rounded-lg border border-accent-200">
            <p className="text-sm font-medium text-accent-700 mb-1">
              Annual Savings
            </p>
            <p className="text-2xl font-bold text-accent-900">
              {formatCurrency(data.annualSavings)}
            </p>
          </div>

          {/* ROI */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm font-medium text-gray-600 mb-1">
              Return on Investment
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {formatPercent(data.roi)}
            </p>
          </div>

          {/* Payback Period */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm font-medium text-gray-600 mb-1">
              Payback Period
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {data.paybackPeriod} months
            </p>
          </div>
        </div>

        {/* Cost Comparison */}
        <div className="pt-4 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Cost Comparison
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Current Monthly Cost</span>
              <span className="font-semibold text-gray-900">
                {formatCurrency(data.currentCost)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Projected Monthly Cost</span>
              <span className="font-semibold text-accent-600">
                {formatCurrency(data.projectedCost)}
              </span>
            </div>
            <div className="h-px bg-gray-200"></div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-medium text-gray-900">Monthly Reduction</span>
              <span className="font-bold text-green-600">
                {formatCurrency(data.monthlySavings)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Matrix Card */}
      <div className="card">
        <MatrixVisualization items={data.impactMatrix} />
      </div>
    </div>
  )
}
