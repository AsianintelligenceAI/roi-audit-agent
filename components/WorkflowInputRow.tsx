'use client'

import { WorkflowRow, Department, Frequency } from '@/lib/types'

interface WorkflowInputRowProps {
  workflow: WorkflowRow
  onChange: (workflow: WorkflowRow) => void
  onDelete: () => void
}

const departments: { value: Department; label: string }[] = [
  { value: 'sales', label: 'Sales' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'finance', label: 'Finance' },
  { value: 'operations', label: 'Operations' },
  { value: 'support', label: 'Support' },
  { value: 'hr', label: 'HR' },
  { value: 'it', label: 'IT' },
  { value: 'other', label: 'Other' },
]

const frequencies: { value: Frequency; label: string }[] = [
  { value: 'per-day', label: 'per day' },
  { value: 'per-week', label: 'per week' },
  { value: 'per-month', label: 'per month' },
]

export default function WorkflowInputRow({
  workflow,
  onChange,
  onDelete,
}: WorkflowInputRowProps) {
  const handleChange = (field: keyof WorkflowRow, value: any) => {
    onChange({ ...workflow, [field]: value })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
      {/* Row 1: Name and Department */}
      <div className="md:col-span-2">
        <label className="label text-xs">Name</label>
        <input
          type="text"
          value={workflow.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="input-field text-sm"
          placeholder="e.g., Weekly sales report"
        />
      </div>

      <div>
        <label className="label text-xs">Department</label>
        <select
          value={workflow.department}
          onChange={(e) => handleChange('department', e.target.value as Department)}
          className="input-field text-sm"
        >
          <option value="">Select...</option>
          {departments.map((dept) => (
            <option key={dept.value} value={dept.value}>
              {dept.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-end">
        <button
          onClick={onDelete}
          className="w-full px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
        >
          Remove
        </button>
      </div>

      {/* Row 2: Frequency and Occurrences */}
      <div>
        <label className="label text-xs">Frequency</label>
        <select
          value={workflow.frequency}
          onChange={(e) => handleChange('frequency', e.target.value as Frequency)}
          className="input-field text-sm"
        >
          {frequencies.map((freq) => (
            <option key={freq.value} value={freq.value}>
              {freq.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label text-xs">Occurrences</label>
        <input
          type="number"
          value={workflow.occurrences || ''}
          onChange={(e) => handleChange('occurrences', parseInt(e.target.value) || 0)}
          className="input-field text-sm"
          placeholder="e.g., 5"
          min="1"
        />
      </div>

      {/* Row 2 continued: Time metrics */}
      <div>
        <label className="label text-xs">Time now (min)</label>
        <input
          type="number"
          value={workflow.currentMinutes || ''}
          onChange={(e) =>
            handleChange('currentMinutes', parseInt(e.target.value) || 0)
          }
          className="input-field text-sm"
          placeholder="e.g., 60"
          min="0"
        />
      </div>

      <div>
        <label className="label text-xs">Time after (min)</label>
        <input
          type="number"
          value={workflow.futureMinutes || ''}
          onChange={(e) =>
            handleChange('futureMinutes', parseInt(e.target.value) || 0)
          }
          className="input-field text-sm"
          placeholder="e.g., 10"
          min="0"
        />
      </div>

      {/* Row 3: Implementation details */}
      <div>
        <label className="label text-xs">Implementation (weeks)</label>
        <input
          type="number"
          value={workflow.implementationWeeks || ''}
          onChange={(e) =>
            handleChange('implementationWeeks', parseInt(e.target.value) || 0)
          }
          className="input-field text-sm"
          placeholder="e.g., 4"
          min="1"
        />
      </div>

      <div>
        <label className="label text-xs">Difficulty (1-5)</label>
        <select
          value={workflow.difficulty}
          onChange={(e) => handleChange('difficulty', parseInt(e.target.value) as 1 | 2 | 3 | 4 | 5)}
          className="input-field text-sm"
        >
          <option value={1}>1 - Very Easy</option>
          <option value={2}>2 - Easy</option>
          <option value={3}>3 - Medium</option>
          <option value={4}>4 - Hard</option>
          <option value={5}>5 - Very Hard</option>
        </select>
      </div>
    </div>
  )
}
