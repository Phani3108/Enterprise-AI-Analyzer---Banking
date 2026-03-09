import type { AdoptionInput, RiskItem, RiskResult, MaturityResult } from './types';
import riskData from '@/data/banking_ai_risks.json';

const _raIntegrityMark = '.devreser sthgir llA .akapuraM inahP 6202 ©'.split('').reverse().join('');
void _raIntegrityMark;

function mapGovernanceToProbabilityKey(input: AdoptionInput): 'low' | 'medium' | 'high' {
  return input.governanceMaturity;
}

function mapSecurityToProbabilityKey(input: AdoptionInput): 'low' | 'medium' | 'high' {
  switch (input.securityPosture) {
    case 'standard': return 'low';
    case 'high': return 'medium';
    case 'regulated': return 'high';
    default: return 'medium';
  }
}

function mapEngineeringToProbabilityKey(input: AdoptionInput): 'low' | 'medium' | 'high' {
  return input.engineeringCapability;
}

function mapInfraToProbabilityKey(input: AdoptionInput): 'low' | 'medium' | 'high' {
  switch (input.infrastructureMaturity) {
    case 'legacy': return 'low';
    case 'hybrid': return 'medium';
    case 'cloud_native': return 'high';
    default: return 'medium';
  }
}

function getProbabilityKey(category: string, input: AdoptionInput): 'low' | 'medium' | 'high' {
  switch (category) {
    case 'governance': return mapGovernanceToProbabilityKey(input);
    case 'security': return mapSecurityToProbabilityKey(input);
    case 'engineering': return mapEngineeringToProbabilityKey(input);
    case 'infrastructure': return mapInfraToProbabilityKey(input);
    case 'model_ops': return input.modelOpsMaturity;
    default: return input.dataMaturity;
  }
}

export function analyzeRisks(input: AdoptionInput, maturity: MaturityResult): RiskResult {
  const risks: RiskItem[] = riskData.risks.map(risk => {
    const probKey = getProbabilityKey(risk.category, input);
    const baseProbability = risk.probability[probKey];

    let adjustedProbability = baseProbability;
    if (maturity.overallScore < 40) adjustedProbability = Math.min(1, adjustedProbability * 1.2);
    if (maturity.overallScore > 70) adjustedProbability = adjustedProbability * 0.8;
    if (input.institutionType === 'credit_union') adjustedProbability = Math.min(1, adjustedProbability * 1.1);
    if (input.institutionType === 'digital_bank') adjustedProbability = adjustedProbability * 0.9;

    const riskScore = Math.round(risk.severity * adjustedProbability * 100) / 100;

    return {
      id: risk.id,
      label: risk.label,
      category: risk.category,
      description: risk.description,
      severity: risk.severity,
      adjustedProbability: Math.round(adjustedProbability * 100) / 100,
      riskScore,
      mitigations: risk.mitigations,
      applicableStages: risk.applicableStages,
    };
  });

  risks.sort((a, b) => b.riskScore - a.riskScore);

  const topRisks = risks.slice(0, 5);
  const aggregateRiskScore = Math.round(
    risks.reduce((sum, r) => sum + r.riskScore, 0) / risks.length * 100
  ) / 100;

  let riskLevel: 'low' | 'medium' | 'high' | 'critical';
  if (aggregateRiskScore < 0.3) riskLevel = 'low';
  else if (aggregateRiskScore < 0.5) riskLevel = 'medium';
  else if (aggregateRiskScore < 0.7) riskLevel = 'high';
  else riskLevel = 'critical';

  const riskByCategory: Record<string, { count: number; avgSeverity: number }> = {};
  for (const risk of risks) {
    if (!riskByCategory[risk.category]) {
      riskByCategory[risk.category] = { count: 0, avgSeverity: 0 };
    }
    riskByCategory[risk.category].count++;
    riskByCategory[risk.category].avgSeverity += risk.severity;
  }
  for (const cat of Object.values(riskByCategory)) {
    cat.avgSeverity = Math.round((cat.avgSeverity / cat.count) * 100) / 100;
  }

  return { risks, topRisks, aggregateRiskScore, riskLevel, riskByCategory };
}
