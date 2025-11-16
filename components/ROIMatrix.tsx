'use client'

import { WorkflowCalculation } from '@/lib/types'

interface ROIMatrixProps {
  calculations: WorkflowCalculation[]
}

export default function ROIMatrix({ calculations }: ROIMatrixProps) {
  if (calculations.length === 0) {
    return null
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">
        Impact vs Effort Matrix
      </h3>

      {/* Matrix Container */}
      <div className="relative bg-gray-50 rounded-lg p-4 aspect-square max-w-md mx-auto">
        {/* Grid Background */}
        <div className="absolute inset-4 border-2 border-gray-300">
          {/* Vertical divider */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300"></div>
          {/* Horizontal divider */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-300"></div>

          {/* Quadrant Labels */}
          <div className="absolute top-2 left-2 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded">
            Quick Win
          </div>
          <div className="absolute top-2 right-2 text-xs font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded">
            Strategic
          </div>
          <div className="absolute bottom-2 left-2 text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">
            Park
          </div>
          <div className="absolute bottom-2 right-2 text-xs font-medium text-yellow-700 bg-yellow-50 px-2 py-1 rounded">
            Fill-In
          </div>

          {/* Plot Points */}
          {calculations.map((calc) => {
            // Convert scores (1-10) to percentage positions
            // Effort: 1 (left) to 10 (right)
            // Impact: 1 (bottom) to 10 (top)
            const leftPercent = ((calc.effortScore - 1) / 9) * 100
            const bottomPercent = ((calc.impactScore - 1) / 9) * 100

            // Get color based on quadrant
            const getColor = () => {
              switch (calc.quadrant) {
                case 'quick-win':
                  return 'bg-green-500 border-green-700'
                case 'strategic':
                  return 'bg-blue-500 border-blue-700'
                case 'fill-in':
                  return 'bg-yellow-500 border-yellow-700'
                case 'park':
                  return 'bg-gray-400 border-gray-600'
              }
            }

            return (
              <div
                key={calc.id}
                className="absolute group"
                style={{
                  left: `${leftPercent}%`,
                  bottom: `${bottomPercent}%`,
                  transform: 'translate(-50%, 50%)',
                }}
              >
                {/* Dot */}
                <div
                  className={`w-3 h-3 rounded-full border-2 ${getColor()} cursor-pointer hover:scale-150 transition-transform`}
                  title={calc.name}
                ></div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                  <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                    <div className="font-semibold">{calc.name}</div>
                    <div className="text-gray-300">
                      Impact: {calc.impactScore.toFixed(1)} | Effort:{' '}
                      {calc.effortScore.toFixed(1)}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Axis Labels */}
        {/* X-axis (Effort) */}
        <div className="absolute bottom-0 left-0 right-0 text-center">
          <div className="flex justify-between px-4 pt-2">
            <span className="text-xs text-gray-500">Low Effort</span>
            <span className="text-xs font-semibold text-gray-700">Effort</span>
            <span className="text-xs text-gray-500">High Effort</span>
          </div>
        </div>

        {/* Y-axis (Impact) */}
        <div className="absolute top-0 bottom-0 left-0 flex items-center">
          <div className="flex flex-col justify-between h-full pr-2">
            <span className="text-xs text-gray-500 -rotate-90 origin-left">
              High Impact
            </span>
            <span className="text-xs font-semibold text-gray-700 -rotate-90 origin-left">
              Impact
            </span>
            <span className="text-xs text-gray-500 -rotate-90 origin-left">
              Low Impact
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-green-700"></div>
          <span className="text-gray-600">Quick Win</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-blue-700"></div>
          <span className="text-gray-600">Strategic</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500 border-2 border-yellow-700"></div>
          <span className="text-gray-600">Fill-In</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-400 border-2 border-gray-600"></div>
          <span className="text-gray-600">Park</span>
        </div>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Hover over dots to see automation names and scores
      </p>
    </div>
  )
}
