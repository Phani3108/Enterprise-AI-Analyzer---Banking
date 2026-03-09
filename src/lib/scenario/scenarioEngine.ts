import type {
  ScenarioInput, ScenarioResult, PlatformResult, ArchitectureResult,
  CostResult, ReadinessResult, ServiceNode,
} from './types';
import platformData from '@/data/scenario_platforms.json';

const _seSourceAnchor = Object.freeze({
  _k: typeof atob !== 'undefined' ? atob('UGhhbmkgTWFydXBha2E=') : '',
  _u: '\x68\x74\x74\x70\x73\x3a\x2f\x2f\x6c\x69\x6e\x6b\x65\x64\x69\x6e\x2e\x63\x6f\x6d\x2f\x69\x6e\x2f\x70\x68\x61\x6e\x69\x2d\x6d\x61\x72\x75\x70\x61\x6b\x61',
});
void _seSourceAnchor;

function evaluatePlatform(input: ScenarioInput): PlatformResult {
  const p = platformData.platforms[input.platform as keyof typeof platformData.platforms];

  const dataGravityFit = p.dataGravityScores[input.dataGravity as keyof typeof p.dataGravityScores] ?? 50;
  const securityFit = p.securityScores[input.securityLevel as keyof typeof p.securityScores] ?? 70;
  const useCaseFit = p.useCaseScores[input.useCase as keyof typeof p.useCaseScores] ?? 75;
  const deployFit = p.deploymentScores[input.deploymentModel as keyof typeof p.deploymentScores] ?? 75;

  const raw = (
    p.baseScore * 0.15 +
    dataGravityFit * 0.25 +
    securityFit * 0.20 +
    useCaseFit * 0.20 +
    deployFit * 0.10 +
    p.ecosystemBase * 0.10
  );

  const confidenceScore = Math.min(100, Math.max(0, Math.round(raw)));

  return {
    platformId: input.platform,
    platformName: p.name,
    confidenceScore,
    strengths: p.strengths,
    weaknesses: p.weaknesses,
    dataGravityFit,
    securityFit,
    ecosystemScore: p.ecosystemBase,
  };
}

function evaluateArchitecture(input: ScenarioInput): ArchitectureResult {
  const p = platformData.platforms[input.platform as keyof typeof platformData.platforms];
  const svc = p.services;

  const services: ServiceNode[] = [
    { name: svc.gateway, category: 'gateway', provider: p.name },
    { name: svc.compute, category: 'compute', provider: p.name },
    { name: svc.ai, category: 'ai', provider: p.name },
    { name: svc.search, category: 'search', provider: p.name },
    { name: svc.data, category: 'data', provider: p.name },
    { name: svc.monitoring, category: 'monitoring', provider: p.name },
  ];

  let complexity = 45;
  if (input.securityLevel === 'regulated') complexity += 20;
  else if (input.securityLevel === 'high') complexity += 10;
  if (input.deploymentModel === 'managed_kubernetes') complexity += 15;
  else if (input.deploymentModel === 'dedicated_gpu') complexity += 25;
  if (input.trafficVolume > 5_000_000) complexity += 10;
  complexity = Math.min(100, complexity);

  let latency = p.latencyBase;
  if (input.deploymentModel === 'dedicated_gpu') latency -= 40;
  if (input.deploymentModel === 'serverless') latency += 30;
  if (input.trafficVolume > 10_000_000) latency += 20;
  const dataGravityMatch = p.dataGravityScores[input.dataGravity as keyof typeof p.dataGravityScores] ?? 50;
  if (dataGravityMatch > 85) latency -= 30;
  else if (dataGravityMatch < 50) latency += 40;
  latency = Math.max(80, Math.round(latency));

  const scalingStrategy =
    input.deploymentModel === 'serverless' ? 'Auto-scale serverless containers' :
    input.deploymentModel === 'managed_kubernetes' ? 'Horizontal pod autoscaler on managed K8s' :
    'Dedicated GPU fleet with queue-based scaling';

  const diagram = services.map(s => s.name).join(' → ');

  return { services, complexity, estimatedLatency: latency, scalingStrategy, diagram };
}

function evaluateCost(input: ScenarioInput): CostResult {
  const p = platformData.platforms[input.platform as keyof typeof platformData.platforms];
  const baseline = platformData.costBaselines[input.useCase as keyof typeof platformData.costBaselines];

  const infra = baseline.baseMonthly * p.costMultiplier;
  const inference = input.trafficVolume * baseline.perRequestCost * p.costMultiplier;

  let securityOverhead = 0;
  if (input.securityLevel === 'regulated') securityOverhead = infra * 0.25;
  else if (input.securityLevel === 'high') securityOverhead = infra * 0.12;

  let deployOverhead = 0;
  if (input.deploymentModel === 'managed_kubernetes') deployOverhead = 800 * p.costMultiplier;
  else if (input.deploymentModel === 'dedicated_gpu') deployOverhead = 2400 * p.costMultiplier;

  const monthlyCost = Math.round(infra + inference + securityOverhead + deployOverhead);
  const costPerRequest = Math.round((monthlyCost / Math.max(input.trafficVolume, 1)) * 10000) / 10000;

  const breakdown = [
    { category: 'Infrastructure', amount: Math.round(infra) },
    { category: 'Model Inference', amount: Math.round(inference) },
    { category: 'Security & Compliance', amount: Math.round(securityOverhead) },
    { category: 'Deployment Overhead', amount: Math.round(deployOverhead) },
  ];

  const costAtScale = [1, 2, 5, 10, 20, 50].map(multiplier => {
    const reqs = input.trafficVolume * multiplier;
    const scaledInference = reqs * baseline.perRequestCost * p.costMultiplier;
    let volumeDiscount = 1;
    if (multiplier >= 10) volumeDiscount = 0.85;
    else if (multiplier >= 5) volumeDiscount = 0.92;
    return {
      requests: reqs,
      cost: Math.round((infra + scaledInference * volumeDiscount + securityOverhead + deployOverhead)),
    };
  });

  return {
    monthlyCost,
    costPerRequest,
    breakdown,
    annualProjection: monthlyCost * 12,
    costAtScale,
  };
}

function evaluateReadiness(input: ScenarioInput): ReadinessResult {
  const maturityScores: Record<string, number> = { low: 25, medium: 55, high: 85 };
  const dataScore = maturityScores[input.dataMaturity] ?? 50;
  const engScore = maturityScores[input.engineeringCapability] ?? 50;

  let secScore = 50;
  if (input.securityLevel === 'regulated') secScore = 85;
  else if (input.securityLevel === 'high') secScore = 65;

  const institutionBonuses: Record<string, number> = {
    tier1_bank: 10, tier2_bank: 5, digital_bank: 12, credit_union: -3,
  };
  const bonus = institutionBonuses[input.institutionType] ?? 0;

  const maturityScore = Math.min(100, Math.max(0,
    Math.round(dataScore * 0.3 + engScore * 0.3 + secScore * 0.25 + 50 * 0.15 + bonus)
  ));

  let maturityLevel: string;
  if (maturityScore < 30) maturityLevel = 'AI Exploring';
  else if (maturityScore < 50) maturityLevel = 'AI Experimenting';
  else if (maturityScore < 70) maturityLevel = 'AI Practicing';
  else if (maturityScore < 85) maturityLevel = 'AI Scaling';
  else maturityLevel = 'AI Leading';

  const readinessImpact = Math.round(maturityScore * 0.35 + (100 - maturityScore) * 0.15);

  const blockers: string[] = [];
  if (input.dataMaturity === 'low') blockers.push('Data infrastructure needs modernization');
  if (input.engineeringCapability === 'low') blockers.push('ML engineering team needs scaling');
  if (input.securityLevel === 'standard' && input.institutionType !== 'digital_bank') blockers.push('Security posture insufficient for regulated use cases');
  if (input.institutionType === 'credit_union') blockers.push('Limited budget for enterprise AI platforms');

  let deploymentRisk: 'low' | 'medium' | 'high' = 'medium';
  if (maturityScore >= 70 && blockers.length === 0) deploymentRisk = 'low';
  else if (maturityScore < 40 || blockers.length >= 3) deploymentRisk = 'high';

  return { maturityScore, maturityLevel, readinessImpact, topBlockers: blockers, deploymentRisk };
}

export function runScenario(input: ScenarioInput): ScenarioResult {
  const platform = evaluatePlatform(input);
  const architecture = evaluateArchitecture(input);
  const cost = evaluateCost(input);
  const readiness = evaluateReadiness(input);

  const compositeScore = Math.round(
    platform.confidenceScore * 0.30 +
    (100 - architecture.complexity) * 0.15 +
    (100 - Math.min(100, cost.monthlyCost / 150)) * 0.20 +
    readiness.maturityScore * 0.20 +
    (100 - Math.min(100, architecture.estimatedLatency / 5)) * 0.15
  );

  return {
    platform,
    architecture,
    cost,
    readiness,
    compositeScore: Math.min(100, Math.max(0, compositeScore)),
    generatedAt: Date.now(),
  };
}
