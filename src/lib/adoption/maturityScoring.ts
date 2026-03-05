import type { AdoptionInput, CategoryScore, MaturityResult } from './types';
import frameworkData from '@/data/banking_ai_maturity_framework.json';

const inputToCategoryMapping: Record<string, keyof AdoptionInput> = {
  data_readiness: 'dataMaturity',
  engineering_capability: 'engineeringCapability',
  governance: 'governanceMaturity',
  model_ops: 'modelOpsMaturity',
  security: 'securityPosture',
  infrastructure: 'infrastructureMaturity',
};

function mapSecurityToLevel(posture: string): 'low' | 'medium' | 'high' {
  switch (posture) {
    case 'standard': return 'low';
    case 'high': return 'medium';
    case 'regulated': return 'high';
    default: return 'medium';
  }
}

function mapInfraToLevel(infra: string): 'low' | 'medium' | 'high' {
  switch (infra) {
    case 'legacy': return 'low';
    case 'hybrid': return 'medium';
    case 'cloud_native': return 'high';
    default: return 'medium';
  }
}

function getLevel(score: number): 'critical' | 'developing' | 'established' | 'advanced' {
  if (score < 30) return 'critical';
  if (score < 55) return 'developing';
  if (score < 75) return 'established';
  return 'advanced';
}

export function computeMaturityScore(input: AdoptionInput): MaturityResult {
  const { categories, institutionModifiers, infrastructureModifiers } = frameworkData;
  const categoryScores: CategoryScore[] = [];

  for (const [catKey, catData] of Object.entries(categories)) {
    const inputKey = inputToCategoryMapping[catKey];
    let rawLevel = input[inputKey] as string;

    if (catKey === 'security') rawLevel = mapSecurityToLevel(rawLevel);
    if (catKey === 'infrastructure') rawLevel = mapInfraToLevel(rawLevel);

    const level = rawLevel as 'low' | 'medium' | 'high';
    const criteriaScores = catData.criteria.map(
      (c: { scores: Record<string, number>; label: string }) => ({
        label: c.label,
        score: c.scores[level] ?? 50,
      })
    );

    const avgScore = criteriaScores.reduce((s: number, c: { score: number }) => s + c.score, 0) / criteriaScores.length;

    let adjustedScore = avgScore;
    const modifier = institutionModifiers[input.institutionType as keyof typeof institutionModifiers];
    if (modifier) {
      if (catKey === 'governance') adjustedScore += modifier.governanceBonus;
      if (catKey === 'engineering_capability') adjustedScore += modifier.engineeringBonus;
      if (catKey === 'infrastructure') adjustedScore += modifier.infrastructureBonus;
    }

    const infraMod = infrastructureModifiers[input.infrastructureMaturity as keyof typeof infrastructureModifiers];
    if (infraMod && catKey === 'infrastructure') {
      adjustedScore += infraMod.penalty;
    }

    adjustedScore = Math.max(0, Math.min(100, adjustedScore));
    const weightedScore = adjustedScore * catData.weight;

    categoryScores.push({
      category: catKey,
      label: catData.label,
      score: Math.round(adjustedScore),
      maxScore: 100,
      weight: catData.weight,
      weightedScore: Math.round(weightedScore * 100) / 100,
      level: getLevel(adjustedScore),
      details: criteriaScores.map(
        (c: { label: string; score: number }) => `${c.label}: ${Math.round(c.score)}/100`
      ),
    });
  }

  const aiUsageBonus: Record<string, number> = {
    none: -5,
    experiments: 0,
    internal_ai: 5,
    customer_ai: 10,
  };

  const rawOverall = categoryScores.reduce((s, c) => s + c.weightedScore, 0);
  const overallScore = Math.max(0, Math.min(100,
    Math.round(rawOverall + (aiUsageBonus[input.currentAIUsage] ?? 0))
  ));

  const strengths = categoryScores
    .filter(c => c.score >= 70)
    .map(c => c.label);

  const weaknesses = categoryScores
    .filter(c => c.score < 50)
    .map(c => c.label);

  const blockers = categoryScores
    .filter(c => c.score < 30)
    .map(c => `${c.label} is critically underdeveloped`);

  if (input.infrastructureMaturity === 'legacy') {
    blockers.push('Legacy infrastructure requires modernization before AI deployment');
  }
  if (input.currentAIUsage === 'none' && input.engineeringCapability === 'low') {
    blockers.push('No AI experience combined with limited engineering capacity');
  }

  let maturityLevel: string;
  if (overallScore < 25) maturityLevel = 'AI Unaware';
  else if (overallScore < 40) maturityLevel = 'AI Exploring';
  else if (overallScore < 55) maturityLevel = 'AI Experimenting';
  else if (overallScore < 70) maturityLevel = 'AI Practicing';
  else if (overallScore < 85) maturityLevel = 'AI Scaling';
  else maturityLevel = 'AI Leading';

  return {
    overallScore,
    categoryScores,
    strengths,
    weaknesses,
    blockers,
    maturityLevel,
  };
}
