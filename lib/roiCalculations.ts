import { WorkflowRow, WorkflowCalculation, Frequency, Quadrant, ROISummary } from './types'

export function calculateWorkflowROI(
  workflow: WorkflowRow,
  hourlyCost: number
): WorkflowCalculation | null {
  // Validate inputs
  if (!workflow.name || !workflow.department || workflow.currentMinutes <= 0) {
    return null
  }

  // Calculate occurrences per month
  const frequencyFactors: Record<Frequency, number> = {
    'per-day': 30,
    'per-week': 4,
    'per-month': 1,
  }
  const occurrencesPerMonth = workflow.occurrences * frequencyFactors[workflow.frequency]

  // Calculate time saved
  const timeSavedPerOccurrenceMin = workflow.currentMinutes - workflow.futureMinutes
  const hoursSavedPerMonth = (occurrencesPerMonth * timeSavedPerOccurrenceMin) / 60

  // Calculate dollar savings
  const dollarSavingsPerMonth = hoursSavedPerMonth * hourlyCost

  // Calculate implementation cost (10 hours per week)
  const implementationCost = workflow.implementationWeeks * 10 * hourlyCost

  // Calculate payback period
  const paybackMonths =
    dollarSavingsPerMonth > 0
      ? implementationCost / dollarSavingsPerMonth
      : 999

  // Calculate 12-month ROI
  const roi12m =
    implementationCost > 0
      ? ((dollarSavingsPerMonth * 12 - implementationCost) / implementationCost) * 100
      : 0

  // Calculate impact score (1-10 based on hours saved)
  const impactScore = clamp(mapRange(hoursSavedPerMonth, 0, 200, 1, 10), 1, 10)

  // Calculate effort score (1-10 based on weeks + difficulty)
  const effortValue = workflow.implementationWeeks + workflow.difficulty
  const effortScore = clamp(mapRange(effortValue, 1, 30, 1, 10), 1, 10)

  // Determine quadrant
  const quadrant = determineQuadrant(impactScore, effortScore, paybackMonths)

  return {
    id: workflow.id,
    name: workflow.name,
    department: workflow.department,
    hoursSavedPerMonth,
    dollarSavingsPerMonth,
    implementationWeeks: workflow.implementationWeeks,
    difficulty: workflow.difficulty,
    implementationCost,
    paybackMonths,
    roi12m,
    impactScore,
    effortScore,
    quadrant,
  }
}

export function calculateSummary(
  calculations: WorkflowCalculation[]
): ROISummary {
  const totalHoursSavedPerMonth = calculations.reduce(
    (sum, calc) => sum + calc.hoursSavedPerMonth,
    0
  )

  const totalDollarSavingsPerMonth = calculations.reduce(
    (sum, calc) => sum + calc.dollarSavingsPerMonth,
    0
  )

  // Find top 3 quick wins by hours saved
  const quickWins = calculations
    .filter((calc) => calc.quadrant === 'quick-win')
    .sort((a, b) => b.hoursSavedPerMonth - a.hoursSavedPerMonth)
    .slice(0, 3)
    .map((calc) => ({
      name: calc.name,
      hoursSavedPerMonth: calc.hoursSavedPerMonth,
    }))

  // Generate recommendations
  const recommendations = generateRecommendations(quickWins, calculations)

  return {
    totalHoursSavedPerMonth,
    totalDollarSavingsPerMonth,
    topQuickWins: quickWins,
    recommendations,
  }
}

// Helper functions
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}

function determineQuadrant(
  impact: number,
  effort: number,
  paybackMonths: number
): Quadrant {
  // Park if payback > 12 months or impact too low
  if (paybackMonths > 12 || impact < 4) {
    return 'park'
  }

  // Quick Win: high impact, low effort
  if (impact >= 7 && effort <= 4) {
    return 'quick-win'
  }

  // Strategic: high impact, high effort
  if (impact >= 7 && effort > 4) {
    return 'strategic'
  }

  // Fill-in: medium impact
  return 'fill-in'
}

function generateRecommendations(
  quickWins: Array<{ name: string; hoursSavedPerMonth: number }>,
  allCalculations: WorkflowCalculation[]
): string {
  if (quickWins.length === 0) {
    const strategicProjects = allCalculations.filter(
      (calc) => calc.quadrant === 'strategic'
    ).length

    if (strategicProjects > 0) {
      return `You have ${strategicProjects} strategic automation${
        strategicProjects > 1 ? 's' : ''
      } that require more effort but offer high impact. Consider tackling these with dedicated resources.`
    }

    return 'Focus on refining your automation ideas to increase their impact and reduce implementation complexity.'
  }

  const topWinNames = quickWins.map((w) => w.name).join(', ')

  return `Start with these Quick Wins for fastest ROI: ${topWinNames}. These automations offer high impact with relatively low implementation effort.`
}
