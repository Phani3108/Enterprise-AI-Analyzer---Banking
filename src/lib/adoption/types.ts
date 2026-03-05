export type InstitutionType = 'tier1_bank' | 'tier2_bank' | 'digital_bank' | 'credit_union';
export type MaturityLevel = 'low' | 'medium' | 'high';
export type SecurityPosture = 'standard' | 'high' | 'regulated';
export type AIUsageLevel = 'none' | 'experiments' | 'internal_ai' | 'customer_ai';
export type InfrastructureMaturity = 'legacy' | 'hybrid' | 'cloud_native';

export interface AdoptionInput {
  institutionType: InstitutionType;
  institutionName: string;
  dataMaturity: MaturityLevel;
  engineeringCapability: MaturityLevel;
  securityPosture: SecurityPosture;
  currentAIUsage: AIUsageLevel;
  infrastructureMaturity: InfrastructureMaturity;
  governanceMaturity: MaturityLevel;
  modelOpsMaturity: MaturityLevel;
  annualITBudget?: number;
  employeeCount?: number;
}

export interface CategoryScore {
  category: string;
  label: string;
  score: number;
  maxScore: number;
  weight: number;
  weightedScore: number;
  level: 'critical' | 'developing' | 'established' | 'advanced';
  details: string[];
}

export interface MaturityResult {
  overallScore: number;
  categoryScores: CategoryScore[];
  strengths: string[];
  weaknesses: string[];
  blockers: string[];
  maturityLevel: string;
}

export interface RiskItem {
  id: string;
  label: string;
  category: string;
  description: string;
  severity: number;
  adjustedProbability: number;
  riskScore: number;
  mitigations: string[];
  applicableStages: string[];
}

export interface RiskResult {
  risks: RiskItem[];
  topRisks: RiskItem[];
  aggregateRiskScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskByCategory: Record<string, { count: number; avgSeverity: number }>;
}

export interface Capability {
  id: string;
  label: string;
  description: string;
  effort: string;
  impact: string;
  prerequisites: string[];
}

export interface RoadmapPhase {
  id: string;
  phase: number;
  label: string;
  subtitle: string;
  description: string;
  durationMonths: { min: number; max: number };
  capabilities: Capability[];
  isReady: boolean;
  readinessGap: number;
  keyMilestones: string[];
  investmentRange: { min: number; max: number };
  teamSize: { min: number; max: number };
}

export interface RoadmapResult {
  phases: RoadmapPhase[];
  currentPhase: number;
  recommendedStartPhase: number;
  totalTimelineMonths: { min: number; max: number };
  recommendedFirstInitiative: string;
}

export interface InvestmentResult {
  totalInvestmentRange: { min: number; max: number };
  phaseBreakdown: {
    phase: string;
    label: string;
    investmentRange: { min: number; max: number };
    teamSize: { min: number; max: number };
    durationMonths: { min: number; max: number };
  }[];
  costMultiplier: number;
  costFactors: string[];
  roiEstimate: { conservativeMonths: number; optimisticMonths: number };
  annualOperatingCost: { min: number; max: number };
}

export interface AdoptionResult {
  input: AdoptionInput;
  maturity: MaturityResult;
  risks: RiskResult;
  roadmap: RoadmapResult;
  investment: InvestmentResult;
  marketSignalHooks: MarketSignalPlaceholder;
}

export interface MarketSignalPlaceholder {
  modelPricingSignals: { status: 'placeholder'; description: string };
  platformCapabilityUpdates: { status: 'placeholder'; description: string };
  developerEcosystemSignals: { status: 'placeholder'; description: string };
}
