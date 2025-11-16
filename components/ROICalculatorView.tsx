'use client'

import { useState } from 'react'
import { WorkflowRow, CostBaseline, WorkflowCalculation, ROISummary } from '@/lib/types'
import { calculateWorkflowROI, calculateSummary } from '@/lib/roiCalculations'
import WorkflowInputRow from './WorkflowInputRow'
import ROISummaryCard from './ROISummaryCard'
import ROIResultsTable from './ROIResultsTable'
import ROIMatrix from './ROIMatrix'

// Sensible placeholder data for demo
const getPlaceholderWorkflows = (): WorkflowRow[] => [
  {
    id: '1',
    name: 'Weekly Sales Report',
    department: 'sales',
    frequency: 'per-week',
    occurrences: 1,
    currentMinutes: 120,
    futureMinutes: 10,
    implementationWeeks: 2,
    difficulty: 2,
  },
  {
    id: '2',
    name: 'Customer Onboarding',
    department: 'support',
    frequency: 'per-day',
    occurrences: 5,
    currentMinutes: 45,
    futureMinutes: 5,
    implementationWeeks: 4,
    difficulty: 3,
  },
  {
    id: '3',
    name: 'Invoice Processing',
    department: 'finance',
    frequency: 'per-week',
    occurrences: 20,
    currentMinutes: 30,
    futureMinutes: 5,
    implementationWeeks: 3,
    difficulty: 2,
  },
]

export default function ROICalculatorView() {
  const [costBaseline, setCostBaseline] = useState<CostBaseline>({
    hourlyCost: 50,
    implementationBudget: 10000,
  })

  const [workflows, setWorkflows] = useState<WorkflowRow[]>(getPlaceholderWorkflows())

  const [calculations, setCalculations] = useState<WorkflowCalculation[]>([])
  const [summary, setSummary] = useState<ROISummary | null>(null)

  const addWorkflow = () => {
    const newWorkflow: WorkflowRow = {
      id: Date.now().toString(),
      name: '',
      department: '',
      frequency: 'per-week',
      occurrences: 1,
      currentMinutes: 0,
      futureMinutes: 0,
      implementationWeeks: 1,
      difficulty: 3,
    }
    setWorkflows([...workflows, newWorkflow])
  }

  const updateWorkflow = (index: number, updatedWorkflow: WorkflowRow) => {
    const newWorkflows = [...workflows]
    newWorkflows[index] = updatedWorkflow
    setWorkflows(newWorkflows)
  }

  const deleteWorkflow = (index: number) => {
    if (workflows.length === 1) {
      return // Keep at least one row
    }
    setWorkflows(workflows.filter((_, i) => i !== index))
  }

  const calculateROI = () => {
    const validCalculations: WorkflowCalculation[] = []

    workflows.forEach((workflow) => {
      const calc = calculateWorkflowROI(workflow, costBaseline.hourlyCost)
      if (calc) {
        validCalculations.push(calc)
      }
    })

    setCalculations(validCalculations)

    if (validCalculations.length > 0) {
      const summaryData = calculateSummary(validCalculations)
      setSummary(summaryData)
    } else {
      setSummary(null)
    }
  }

  const resetToPlaceholder = () => {
    setWorkflows(getPlaceholderWorkflows())
    setCostBaseline({ hourlyCost: 50, implementationBudget: 10000 })
    setCalculations([])
    setSummary(null)
  }

  const clearAll = () => {
    setWorkflows([{
      id: Date.now().toString(),
      name: '',
      department: '',
      frequency: 'per-week',
      occurrences: 1,
      currentMinutes: 0,
      futureMinutes: 0,
      implementationWeeks: 1,
      difficulty: 3,
    }])
    setCostBaseline({ hourlyCost: 50, implementationBudget: 10000 })
    setCalculations([])
    setSummary(null)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Column: Inputs */}
      <div className="space-y-6">
        {/* Cost Baseline Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Cost Baseline
          </h3>

          <div className="space-y-4">
            <div>
              <label className="label">Average Hourly Cost ($)</label>
              <input
                type="number"
                value={costBaseline.hourlyCost || ''}
                onChange={(e) =>
                  setCostBaseline({
                    ...costBaseline,
                    hourlyCost: parseFloat(e.target.value) || 0,
                  })
                }
                className="input-field"
                placeholder="e.g., 50"
                min="1"
              />
            </div>

            <div>
              <label className="label">
                Typical Implementation Budget per Automation ($)
              </label>
              <input
                type="number"
                value={costBaseline.implementationBudget || ''}
                onChange={(e) =>
                  setCostBaseline({
                    ...costBaseline,
                    implementationBudget: parseFloat(e.target.value) || 0,
                  })
                }
                className="input-field"
                placeholder="e.g., 10000"
                min="1"
              />
              <p className="text-xs text-gray-500 mt-1">
                Note: Actual implementation cost is calculated as: weeks × 10 hours × hourly cost
              </p>
            </div>
          </div>
        </div>

        {/* Workflows Card */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Workflows
          </h3>

          <div className="space-y-4">
            {workflows.map((workflow, index) => (
              <WorkflowInputRow
                key={workflow.id}
                workflow={workflow}
                onChange={(updated) => updateWorkflow(index, updated)}
                onDelete={() => deleteWorkflow(index)}
              />
            ))}
          </div>

          <button
            onClick={addWorkflow}
            className="mt-4 w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Workflow
          </button>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button onClick={calculateROI} className="btn-primary w-full">
            Calculate ROI
          </button>

          <div className="flex gap-2">
            <button
              onClick={resetToPlaceholder}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
            >
              Reset to Example
            </button>
            <button
              onClick={clearAll}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Results */}
      <div className="space-y-6">
        {summary && <ROISummaryCard summary={summary} />}
        {calculations.length > 0 && <ROIResultsTable calculations={calculations} />}
        {calculations.length > 0 && <ROIMatrix calculations={calculations} />}

        {!summary && (
          <div className="card text-center py-12">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg font-medium text-gray-900 mb-2">
              Ready to Calculate ROI
            </p>
            <p className="text-sm text-gray-600">
              Add workflow details and click Calculate ROI to see your results
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
