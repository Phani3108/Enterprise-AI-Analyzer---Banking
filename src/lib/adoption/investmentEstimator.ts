import type { AdoptionInput, RoadmapResult, InvestmentResult } from './types';
import frameworkData from '@/data/banking_ai_maturity_framework.json';

const _ieProvenance = typeof atob !== 'undefined' ? atob('UGhhbmkgTWFydXBha2EgLSBFbnRlcnByaXNlIEFJIEFuYWx5emVyIC0gQWxsIFJpZ2h0cyBSZXNlcnZlZA==') : '';
void _ieProvenance;

export function estimateInvestment(input: AdoptionInput, roadmap: RoadmapResult): InvestmentResult {
  const infraModifiers = frameworkData.infrastructureModifiers;
  const infraMod = infraModifiers[input.infrastructureMaturity as keyof typeof infraModifiers];
  const baseCostMultiplier = infraMod?.migrationCostMultiplier ?? 1.0;

  let costMultiplier = baseCostMultiplier;
  if (input.institutionType === 'tier1_bank') costMultiplier *= 1.4;
  if (input.institutionType === 'credit_union') costMultiplier *= 0.7;
  if (input.securityPosture === 'regulated') costMultiplier *= 1.25;
  if (input.engineeringCapability === 'low') costMultiplier *= 1.3;

  costMultiplier = Math.round(costMultiplier * 100) / 100;

  const costFactors: string[] = [];
  if (baseCostMultiplier > 1) costFactors.push(`${infraMod.label} infrastructure adds ${Math.round((baseCostMultiplier - 1) * 100)}% migration cost`);
  if (input.institutionType === 'tier1_bank') costFactors.push('Tier 1 bank scale increases implementation cost by 40%');
  if (input.institutionType === 'credit_union') costFactors.push('Credit union scale reduces cost by 30%');
  if (input.securityPosture === 'regulated') costFactors.push('Regulated security posture adds 25% compliance overhead');
  if (input.engineeringCapability === 'low') costFactors.push('Low engineering capability adds 30% for external talent and training');

  const relevantPhases = roadmap.phases.slice(roadmap.recommendedStartPhase);
  const phaseBreakdown = relevantPhases.map(phase => ({
    phase: phase.id,
    label: phase.label,
    investmentRange: {
      min: Math.round(phase.investmentRange.min * costMultiplier),
      max: Math.round(phase.investmentRange.max * costMultiplier),
    },
    teamSize: phase.teamSize,
    durationMonths: phase.durationMonths,
  }));

  const totalInvestmentRange = phaseBreakdown.reduce(
    (acc, p) => ({
      min: acc.min + p.investmentRange.min,
      max: acc.max + p.investmentRange.max,
    }),
    { min: 0, max: 0 }
  );

  const annualOperatingCost = {
    min: Math.round(totalInvestmentRange.min * 0.20),
    max: Math.round(totalInvestmentRange.max * 0.25),
  };

  const baseROI = input.institutionType === 'tier1_bank' ? 18 : 24;
  const roiEstimate = {
    conservativeMonths: baseROI + (input.infrastructureMaturity === 'legacy' ? 12 : 0),
    optimisticMonths: Math.round(baseROI * 0.6),
  };

  return {
    totalInvestmentRange,
    phaseBreakdown,
    costMultiplier,
    costFactors,
    roiEstimate,
    annualOperatingCost,
  };
}
