'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store/useAppStore'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import StepIndicator from '@/components/StepIndicator'
import Step1CompanyBasics from '@/components/Step1CompanyBasics'
import Step2WorkflowsPain from '@/components/Step2WorkflowsPain'
import Step3ReviewRun from '@/components/Step3ReviewRun'
import AuditResults from '@/components/AuditResults'
import ROICalculatorView from '@/components/ROICalculatorView'
import { AuditFormData, Step1Data, Step2Data, AuditResult } from '@/lib/types'

export default function Home() {
  const { currentView } = useAppStore()

  // AI Audit state
  const [currentStep, setCurrentStep] = useState(1)
  const [step1Data, setStep1Data] = useState<Step1Data>({
    industry: '',
    teamSize: 0,
    revenueRange: '',
    toolsUsed: [],
  })
  const [step2Data, setStep2Data] = useState<Step2Data>({
    repetitiveTasks: '',
    painPoints: [],
    manualHoursPerWeek: 0,
    avgHourlyCost: 0,
  })
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null)
  const [auditLoading, setAuditLoading] = useState(false)

  const steps = [
    { number: 1, title: 'Company Basics' },
    { number: 2, title: 'Workflows & Pain' },
    { number: 3, title: 'Review & Run' },
  ]

  const handleRunAudit = async () => {
    setAuditLoading(true)

    const formData: AuditFormData = {
      step1: step1Data,
      step2: step2Data,
    }

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json()
      setAuditResult(result)
    } catch (error) {
      console.error('Error running audit:', error)
    } finally {
      setAuditLoading(false)
    }
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentView === 'audit' ? (
          /* AI Audit View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sidebar - Stepper */}
            <div className="lg:col-span-3">
              <div className="sticky top-8">
                <StepIndicator currentStep={currentStep} steps={steps} />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-9 space-y-8">
              {/* Form Card */}
              <div className="card">
                {currentStep === 1 && (
                  <Step1CompanyBasics
                    data={step1Data}
                    onChange={setStep1Data}
                    onNext={() => setCurrentStep(2)}
                  />
                )}

                {currentStep === 2 && (
                  <Step2WorkflowsPain
                    data={step2Data}
                    onChange={setStep2Data}
                    onNext={() => setCurrentStep(3)}
                    onBack={() => setCurrentStep(1)}
                  />
                )}

                {currentStep === 3 && (
                  <Step3ReviewRun
                    formData={{ step1: step1Data, step2: step2Data }}
                    onBack={() => setCurrentStep(2)}
                    onRunAudit={handleRunAudit}
                    loading={auditLoading}
                  />
                )}
              </div>

              {/* Results Section */}
              {auditResult && !auditLoading && (
                <AuditResults result={auditResult} />
              )}
            </div>
          </div>
        ) : (
          /* ROI Calculator View */
          <ROICalculatorView />
        )}
      </main>
    </div>
  )
}
