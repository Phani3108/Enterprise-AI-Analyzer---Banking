export type PlatformId = 'vertex_ai' | 'azure_openai' | 'bedrock' | 'openai_direct';
export type UseCaseId = 'customer_support' | 'fraud_detection' | 'document_processing' | 'knowledge_search' | 'underwriting' | 'financial_advisor';
export type DataGravity = 'bigquery' | 'snowflake' | 'redshift' | 'azure_synapse' | 'on_premise';
export type SecurityLevel = 'standard' | 'high' | 'regulated';
export type DeploymentModel = 'serverless' | 'managed_kubernetes' | 'dedicated_gpu';
export type InstitutionType = 'tier1_bank' | 'tier2_bank' | 'digital_bank' | 'credit_union';
export type MaturityLevel = 'low' | 'medium' | 'high';
export type TrafficTier = 'low' | 'medium' | 'high' | 'very_high';

export interface ScenarioInput {
  name: string;
  useCase: UseCaseId;
  platform: PlatformId;
  dataGravity: DataGravity;
  securityLevel: SecurityLevel;
  deploymentModel: DeploymentModel;
  trafficVolume: number;
  institutionType: InstitutionType;
  dataMaturity: MaturityLevel;
  engineeringCapability: MaturityLevel;
}

export interface PlatformResult {
  platformId: PlatformId;
  platformName: string;
  confidenceScore: number;
  strengths: string[];
  weaknesses: string[];
  dataGravityFit: number;
  securityFit: number;
  ecosystemScore: number;
}

export interface ArchitectureResult {
  services: ServiceNode[];
  complexity: number;
  estimatedLatency: number;
  scalingStrategy: string;
  diagram: string;
}

export interface ServiceNode {
  name: string;
  category: 'gateway' | 'compute' | 'ai' | 'search' | 'data' | 'monitoring';
  provider: string;
}

export interface CostResult {
  monthlyCost: number;
  costPerRequest: number;
  breakdown: { category: string; amount: number }[];
  annualProjection: number;
  costAtScale: { requests: number; cost: number }[];
}

export interface ReadinessResult {
  maturityScore: number;
  maturityLevel: string;
  readinessImpact: number;
  topBlockers: string[];
  deploymentRisk: 'low' | 'medium' | 'high';
}

export interface ScenarioResult {
  platform: PlatformResult;
  architecture: ArchitectureResult;
  cost: CostResult;
  readiness: ReadinessResult;
  compositeScore: number;
  generatedAt: number;
}

export interface Scenario {
  id: string;
  input: ScenarioInput;
  result: ScenarioResult;
  createdAt: number;
  updatedAt: number;
  color: string;
}

export interface ComparisonResult {
  scenarios: Scenario[];
  categories: ComparisonCategory[];
  winner: { scenarioId: string; confidence: number; reasons: string[] };
  radarData: { category: string; [scenarioId: string]: number | string }[];
}

export interface ComparisonCategory {
  key: string;
  label: string;
  values: { scenarioId: string; value: string | number; isWinner: boolean }[];
}
