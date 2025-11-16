'use client'

import { ImpactMatrixItem } from '@/lib/types'

interface MatrixVisualizationProps {
  items: ImpactMatrixItem[]
}

export default function MatrixVisualization({ items }: MatrixVisualizationProps) {
  const getImpactColor = (impact: 'low' | 'medium' | 'high') => {
    switch (impact) {
      case 'low':
        return 'bg-gray-300 border-gray-400'
      case 'medium':
        return 'bg-accent-300 border-accent-500'
      case 'high':
        return 'bg-accent-500 border-accent-700'
    }
  }

  const getImpactSize = (impact: 'low' | 'medium' | 'high') => {
    switch (impact) {
      case 'low':
        return 'h-8 w-8'
      case 'medium':
        return 'h-12 w-12'
      case 'high':
        return 'h-16 w-16'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Impact Matrix
        </h3>

        {/* Visual Grid */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4">
            {items.map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`${getImpactSize(item.impact)} ${getImpactColor(
                    item.impact
                  )} rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center`}
                >
                  <span className="text-white font-bold text-sm">
                    {item.score}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-700 mt-2 text-center">
                  {item.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-gray-300 border-2 border-gray-400"></div>
          <span className="text-gray-600">Low Impact</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-accent-300 border-2 border-accent-500"></div>
          <span className="text-gray-600">Medium Impact</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-accent-500 border-2 border-accent-700"></div>
          <span className="text-gray-600">High Impact</span>
        </div>
      </div>

      {/* Details List */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">{item.category}</h4>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  item.impact === 'high'
                    ? 'bg-accent-100 text-accent-700'
                    : item.impact === 'medium'
                    ? 'bg-accent-50 text-accent-600'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {item.impact.charAt(0).toUpperCase() + item.impact.slice(1)} Impact
              </span>
            </div>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
