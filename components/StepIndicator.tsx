'use client'

interface Step {
  number: number
  title: string
}

interface StepIndicatorProps {
  currentStep: number
  steps: Step[]
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex flex-col space-y-4">
      {steps.map((step, index) => {
        const isActive = currentStep === step.number
        const isCompleted = currentStep > step.number
        const isLast = index === steps.length - 1

        return (
          <div key={step.number} className="flex items-start">
            <div className="flex flex-col items-center">
              {/* Circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  isCompleted
                    ? 'bg-accent-600 text-white'
                    : isActive
                    ? 'bg-accent-600 text-white ring-4 ring-accent-100'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isCompleted ? (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  step.number
                )}
              </div>

              {/* Connector Line */}
              {!isLast && (
                <div
                  className={`w-0.5 h-12 mt-2 ${
                    isCompleted ? 'bg-accent-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>

            {/* Label */}
            <div className="ml-4 flex-1">
              <p
                className={`text-sm font-medium ${
                  isActive
                    ? 'text-accent-600'
                    : isCompleted
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                {step.title}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
