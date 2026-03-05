import type { AdoptionInput, MaturityResult, RoadmapPhase, RoadmapResult } from './types';
import roadmapData from '@/data/banking_ai_roadmaps.json';

export function generateRoadmap(input: AdoptionInput, maturity: MaturityResult): RoadmapResult {
  const phases: RoadmapPhase[] = roadmapData.phases.map(phase => {
    const isReady = maturity.overallScore >= phase.maturityThreshold;
    const readinessGap = isReady ? 0 : phase.maturityThreshold - maturity.overallScore;

    let adjustedDuration = { ...phase.durationMonths };
    if (input.institutionType === 'tier1_bank') {
      adjustedDuration.min = Math.round(adjustedDuration.min * 1.3);
      adjustedDuration.max = Math.round(adjustedDuration.max * 1.3);
    }
    if (input.institutionType === 'credit_union') {
      adjustedDuration.min = Math.round(adjustedDuration.min * 1.5);
      adjustedDuration.max = Math.round(adjustedDuration.max * 1.5);
    }
    if (input.infrastructureMaturity === 'legacy') {
      adjustedDuration.min += 3;
      adjustedDuration.max += 6;
    }
    if (input.engineeringCapability === 'low') {
      adjustedDuration.min += 2;
      adjustedDuration.max += 4;
    }

    return {
      id: phase.id,
      phase: phase.phase,
      label: phase.label,
      subtitle: phase.subtitle,
      description: phase.description,
      durationMonths: adjustedDuration,
      capabilities: phase.capabilities,
      isReady,
      readinessGap,
      keyMilestones: phase.keyMilestones,
      investmentRange: phase.investmentRange,
      teamSize: phase.teamSize,
    };
  });

  let currentPhase = 0;
  const aiUsagePhaseMap: Record<string, number> = {
    none: 0,
    experiments: 0,
    internal_ai: 1,
    customer_ai: 2,
  };
  currentPhase = aiUsagePhaseMap[input.currentAIUsage] ?? 0;

  const recommendedStartPhase = currentPhase;

  const remainingPhases = phases.slice(recommendedStartPhase);
  const totalTimelineMonths = remainingPhases.reduce(
    (acc, p) => ({
      min: acc.min + p.durationMonths.min,
      max: acc.max + p.durationMonths.max,
    }),
    { min: 0, max: 0 }
  );

  let recommendedFirstInitiative: string;
  if (maturity.overallScore < 30) {
    recommendedFirstInitiative = 'Internal AI copilots for compliance teams — low risk, high visibility';
  } else if (maturity.overallScore < 55) {
    recommendedFirstInitiative = 'RAG-powered internal knowledge search — builds AI muscle without customer exposure';
  } else if (maturity.overallScore < 75) {
    recommendedFirstInitiative = 'AI-augmented fraud detection — high impact, leverages existing risk infrastructure';
  } else {
    recommendedFirstInitiative = 'Customer-facing AI banking assistant — differentiation play for AI-mature institutions';
  }

  return {
    phases,
    currentPhase,
    recommendedStartPhase,
    totalTimelineMonths,
    recommendedFirstInitiative,
  };
}
