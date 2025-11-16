import { NextRequest, NextResponse } from 'next/server'
import { AuditFormData, AuditResult, AutomationIdea } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const formData: AuditFormData = await request.json()
    const { step1, step2 } = formData

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Format industry for display
    const formatIndustry = (industry: string) => {
      return industry
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    }

    // Generate mock automation ideas based on input
    const automationIdeas: AutomationIdea[] = [
      {
        name: 'Automated Lead Qualification',
        department: 'Sales & Marketing',
        description:
          'AI agent screens incoming leads, asks qualifying questions, and routes high-value prospects to your sales team.',
        businessCase:
          'Reduce time spent on unqualified leads by 60%, allowing sales team to focus on closing deals.',
        estimatedHoursPerWeek: Math.round(step2.manualHoursPerWeek * 0.25),
        systemsInvolved: step1.toolsUsed.includes('crm')
          ? ['CRM', 'Email']
          : ['Email', 'Web Forms'],
        riskNotes: 'Ensure AI maintains brand voice and doesn\'t filter out edge-case opportunities.',
      },
      {
        name: 'Invoice & Billing Automation',
        department: 'Finance',
        description:
          'Automatically generate, send, and follow up on invoices. Handle payment reminders and reconciliation.',
        businessCase:
          'Eliminate manual invoice creation and reduce days sales outstanding by 15-20%.',
        estimatedHoursPerWeek: Math.round(step2.manualHoursPerWeek * 0.2),
        systemsInvolved: step1.toolsUsed.includes('excel')
          ? ['Excel', 'Email', 'Accounting Software']
          : ['Accounting Software', 'Email'],
        riskNotes: 'Requires integration with existing accounting system and careful error handling.',
      },
      {
        name: 'Customer Support Triage',
        department: 'Customer Success',
        description:
          'AI handles common support queries, provides instant answers from knowledge base, and escalates complex issues.',
        businessCase:
          'Resolve 40% of support tickets automatically, reduce response time from hours to seconds.',
        estimatedHoursPerWeek: Math.round(step2.manualHoursPerWeek * 0.3),
        systemsInvolved: ['Support Portal', 'Email', 'Knowledge Base'],
        riskNotes: 'Monitor customer satisfaction closely during rollout to ensure quality.',
      },
      {
        name: 'Automated Reporting Dashboard',
        department: 'Operations',
        description:
          'Generate weekly/monthly reports automatically by pulling data from multiple systems and creating visualizations.',
        businessCase:
          'Save 8-10 hours per week on manual data compilation and reduce reporting errors.',
        estimatedHoursPerWeek: Math.round(step2.manualHoursPerWeek * 0.15),
        systemsInvolved: step1.toolsUsed.includes('excel')
          ? ['Excel', 'Database', 'BI Tools']
          : ['Database', 'BI Tools'],
        riskNotes: 'Data accuracy depends on quality of source systems.',
      },
    ]

    const result: AuditResult = {
      companySnapshot: {
        industry: formatIndustry(step1.industry),
        teamSize: step1.teamSize,
        revenueRange: step1.revenueRange,
        currentWeeklyManualHours: step2.manualHoursPerWeek,
      },
      automationIdeas,
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Audit API error:', error)
    return NextResponse.json(
      { error: 'Failed to process audit' },
      { status: 500 }
    )
  }
}
