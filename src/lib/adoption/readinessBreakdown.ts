import type { AdoptionInput, MaturityResult, RiskResult, RoadmapResult, InvestmentResult, AdoptionResult, MarketSignalPlaceholder } from './types';
import { computeMaturityScore } from './maturityScoring';
import { analyzeRisks } from './riskAnalyzer';
import { generateRoadmap } from './roadmapGenerator';
import { estimateInvestment } from './investmentEstimator';

export function analyzeAdoption(input: AdoptionInput): AdoptionResult {
  const maturity: MaturityResult = computeMaturityScore(input);
  const risks: RiskResult = analyzeRisks(input, maturity);
  const roadmap: RoadmapResult = generateRoadmap(input, maturity);
  const investment: InvestmentResult = estimateInvestment(input, roadmap);

  const marketSignalHooks: MarketSignalPlaceholder = {
    modelPricingSignals: {
      status: 'placeholder',
      description: 'Live pricing from Vertex AI, Azure OpenAI, and Bedrock APIs',
    },
    platformCapabilityUpdates: {
      status: 'placeholder',
      description: 'Real-time context window, latency, and benchmark data',
    },
    developerEcosystemSignals: {
      status: 'placeholder',
      description: 'GitHub activity, SDK maturity, and community growth metrics',
    },
  };

  return {
    input,
    maturity,
    risks,
    roadmap,
    investment,
    marketSignalHooks,
  };
}
