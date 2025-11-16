'use client'

import { WorkflowCalculation, Quadrant } from '@/lib/types'

interface ROIResultsTableProps {
  calculations: WorkflowCalculation[]
}

export default function ROIResultsTable({ calculations }: ROIResultsTableProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const getQuadrantStyle = (quadrant: Quadrant) => {
    switch (quadrant) {
      case 'quick-win':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'strategic':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'fill-in':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'park':
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getQuadrantLabel = (quadrant: Quadrant) => {
    switch (quadrant) {
      case 'quick-win':
        return 'Quick Win'
      case 'strategic':
        return 'Strategic'
      case 'fill-in':
        return 'Fill-In'
      case 'park':
        return 'Park'
    }
  }

  if (calculations.length === 0) {
    return (
      <div className="card text-center py-12 text-gray-500">
        <p>No calculations yet. Add workflows and click Calculate ROI.</p>
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        Automation Analysis
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 font-semibold text-gray-700">
                Name
              </th>
              <th className="text-left py-3 px-2 font-semibold text-gray-700">
                Dept
              </th>
              <th className="text-right py-3 px-2 font-semibold text-gray-700">
                Hrs/Mo
              </th>
              <th className="text-right py-3 px-2 font-semibold text-gray-700">
                $/Mo
              </th>
              <th className="text-right py-3 px-2 font-semibold text-gray-700">
                Impl. Wks
              </th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">
                Diff.
              </th>
              <th className="text-right py-3 px-2 font-semibold text-gray-700">
                Payback
              </th>
              <th className="text-right py-3 px-2 font-semibold text-gray-700">
                ROI 12m
              </th>
              <th className="text-center py-3 px-2 font-semibold text-gray-700">
                Quadrant
              </th>
            </tr>
          </thead>
          <tbody>
            {calculations.map((calc) => (
              <tr key={calc.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-2 font-medium text-gray-900">
                  {calc.name}
                </td>
                <td className="py-3 px-2 text-gray-600 capitalize">
                  {calc.department}
                </td>
                <td className="py-3 px-2 text-right text-gray-900">
                  {calc.hoursSavedPerMonth.toFixed(1)}
                </td>
                <td className="py-3 px-2 text-right font-medium text-gray-900">
                  {formatCurrency(calc.dollarSavingsPerMonth)}
                </td>
                <td className="py-3 px-2 text-right text-gray-600">
                  {calc.implementationWeeks}
                </td>
                <td className="py-3 px-2 text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700 font-semibold">
                    {calc.difficulty}
                  </span>
                </td>
                <td className="py-3 px-2 text-right text-gray-900">
                  {calc.paybackMonths < 100
                    ? `${calc.paybackMonths.toFixed(1)} mo`
                    : '>99 mo'}
                </td>
                <td
                  className={`py-3 px-2 text-right font-semibold ${
                    calc.roi12m > 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {calc.roi12m.toFixed(0)}%
                </td>
                <td className="py-3 px-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getQuadrantStyle(
                      calc.quadrant
                    )}`}
                  >
                    {getQuadrantLabel(calc.quadrant)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
