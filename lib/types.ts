// AI Audit Types
export type Industry = 'hotels' | 'clinics' | 'professional-services' | 'ecommerce' | 'other';
export type RevenueRange = '<$500k' | '$500k-$2M' | '$2M-$10M' | '>$10M';
export type Tool = 'google-workspace' | 'microsoft-365' | 'pms' | 'crm' | 'excel' | 'custom-software' | 'other';
export type PainPoint = 'leads' | 'onboarding' | 'reporting' | 'billing' | 'support' | 'other';

export interface Step1Data {
  industry: Industry | '';
  teamSize: number;
  revenueRange: RevenueRange | '';
  toolsUsed: Tool[];
}

export interface Step2Data {
  repetitiveTasks: string;
  painPoints: PainPoint[];
  manualHoursPerWeek: number;
  avgHourlyCost: number;
}

export interface AuditFormData {
  step1: Step1Data;
  step2: Step2Data;
}

export interface AutomationIdea {
  name: string;
  department: string;
  description: string;
  businessCase: string;
  estimatedHoursPerWeek: number;
  systemsInvolved: string[];
  riskNotes: string;
}

export interface AuditResult {
  companySnapshot: {
    industry: string;
    teamSize: number;
    revenueRange: string;
    currentWeeklyManualHours: number;
  };
  automationIdeas: AutomationIdea[];
}

// ROI Calculator Types
export type Frequency = 'per-day' | 'per-week' | 'per-month';
export type Department = 'sales' | 'marketing' | 'finance' | 'operations' | 'support' | 'hr' | 'it' | 'other';
export type Quadrant = 'quick-win' | 'strategic' | 'fill-in' | 'park';

export interface WorkflowRow {
  id: string;
  name: string;
  department: Department | '';
  frequency: Frequency;
  occurrences: number;
  currentMinutes: number;
  futureMinutes: number;
  implementationWeeks: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export interface CostBaseline {
  hourlyCost: number;
  implementationBudget: number;
}

export interface WorkflowCalculation {
  id: string;
  name: string;
  department: string;
  hoursSavedPerMonth: number;
  dollarSavingsPerMonth: number;
  implementationWeeks: number;
  difficulty: number;
  implementationCost: number;
  paybackMonths: number;
  roi12m: number;
  impactScore: number;
  effortScore: number;
  quadrant: Quadrant;
}

export interface ROISummary {
  totalHoursSavedPerMonth: number;
  totalDollarSavingsPerMonth: number;
  topQuickWins: Array<{
    name: string;
    hoursSavedPerMonth: number;
  }>;
  recommendations: string;
}

// Legacy types (keeping for old ROI results component)
export interface ROIMetrics {
  currentCost: number;
  projectedCost: number;
  monthlySavings: number;
  annualSavings: number;
  roi: number;
  paybackPeriod: number;
  impactMatrix: ImpactMatrixItem[];
}

export interface ImpactMatrixItem {
  category: string;
  impact: 'low' | 'medium' | 'high';
  score: number;
  description: string;
}
