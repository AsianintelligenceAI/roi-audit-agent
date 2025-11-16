import { NextRequest, NextResponse } from 'next/server'
import { AuditFormData, ROIMetrics } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const formData: AuditFormData = await request.json()

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock ROI calculations
    const currentCost = formData.currentAgents * formData.avgCostPerAgent
    const projectedCost = currentCost * 0.65 // 35% reduction
    const monthlySavings = currentCost - projectedCost
    const annualSavings = monthlySavings * 12
    const roi = ((annualSavings - 50000) / 50000) * 100 // Assuming $50k implementation cost
    const paybackPeriod = Math.round(50000 / monthlySavings)

    // Mock impact matrix data
    const impactMatrix = [
      {
        category: 'Cost Reduction',
        impact: 'high' as const,
        score: 95,
        description: 'Significant reduction in operational costs through automation',
      },
      {
        category: 'Response Time',
        impact: 'high' as const,
        score: 88,
        description: 'Immediate AI responses reduce customer wait times by 70%',
      },
      {
        category: 'Scalability',
        impact: 'high' as const,
        score: 92,
        description: 'Handle 3x volume without additional headcount',
      },
      {
        category: 'Customer Satisfaction',
        impact: 'medium' as const,
        score: 78,
        description: 'Faster resolution times improve CSAT scores',
      },
      {
        category: '24/7 Availability',
        impact: 'high' as const,
        score: 98,
        description: 'Round-the-clock support without staffing constraints',
      },
      {
        category: 'Agent Productivity',
        impact: 'medium' as const,
        score: 82,
        description: 'Human agents focus on complex, high-value interactions',
      },
    ]

    const result: ROIMetrics = {
      currentCost,
      projectedCost,
      monthlySavings,
      annualSavings,
      roi,
      paybackPeriod,
      impactMatrix,
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('ROI API error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate ROI' },
      { status: 500 }
    )
  }
}
