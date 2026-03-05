import type { Scenario, ComparisonResult, ComparisonCategory } from './types';

export function compareScenarios(scenarios: Scenario[]): ComparisonResult {
  if (scenarios.length < 2) {
    throw new Error('Need at least 2 scenarios to compare');
  }

  const categories: ComparisonCategory[] = [
    buildCategory('Platform', scenarios, s => s.result.platform.platformName),
    buildNumericCategory('Confidence', scenarios, s => s.result.platform.confidenceScore, '%', true),
    buildNumericCategory('Monthly Cost', scenarios, s => s.result.cost.monthlyCost, '', false, v => `$${v.toLocaleString()}`),
    buildNumericCategory('Latency', scenarios, s => s.result.architecture.estimatedLatency, 'ms', false),
    buildNumericCategory('Complexity', scenarios, s => s.result.architecture.complexity, '/100', false),
    buildNumericCategory('AI Readiness', scenarios, s => s.result.readiness.maturityScore, '/100', true),
    buildNumericCategory('Readiness Impact', scenarios, s => s.result.readiness.readinessImpact, ' pts', true),
    buildCategory('Deployment Risk', scenarios, s => s.result.readiness.deploymentRisk),
    buildCategory('Scaling Strategy', scenarios, s => s.result.architecture.scalingStrategy),
    buildNumericCategory('Composite Score', scenarios, s => s.result.compositeScore, '/100', true),
  ];

  const radarCategories = [
    'Platform Fit',
    'Cost Efficiency',
    'Risk Profile',
    'Architecture',
    'Readiness',
  ];

  const radarData: { category: string; [scenarioId: string]: string | number }[] = radarCategories.map(cat => {
    const row: { category: string; [scenarioId: string]: string | number } = { category: cat };
    for (const sc of scenarios) {
      let val = 50;
      switch (cat) {
        case 'Platform Fit':
          val = sc.result.platform.confidenceScore;
          break;
        case 'Cost Efficiency':
          val = Math.max(0, 100 - Math.min(100, sc.result.cost.monthlyCost / 150));
          break;
        case 'Risk Profile':
          val = sc.result.readiness.deploymentRisk === 'low' ? 90 :
                sc.result.readiness.deploymentRisk === 'medium' ? 60 : 30;
          break;
        case 'Architecture':
          val = 100 - sc.result.architecture.complexity;
          break;
        case 'Readiness':
          val = sc.result.readiness.maturityScore;
          break;
      }
      row[sc.id] = val;
    }
    return row;
  });

  const scored = scenarios.map(s => ({
    id: s.id,
    score: s.result.compositeScore,
  })).sort((a, b) => b.score - a.score);

  const topScore = scored[0].score;
  const secondScore = scored.length > 1 ? scored[1].score : 0;
  const gap = topScore - secondScore;
  const confidence = Math.min(99, Math.max(55, Math.round(60 + gap * 1.5)));

  const winnerScenario = scenarios.find(s => s.id === scored[0].id)!;
  const reasons: string[] = [];
  if (winnerScenario.result.platform.confidenceScore >= 85) reasons.push('Strong platform fit for use case');
  if (winnerScenario.result.cost.monthlyCost <= Math.min(...scenarios.map(s => s.result.cost.monthlyCost))) reasons.push('Lowest operational cost');
  if (winnerScenario.result.architecture.estimatedLatency <= Math.min(...scenarios.map(s => s.result.architecture.estimatedLatency))) reasons.push('Best latency performance');
  if (winnerScenario.result.readiness.deploymentRisk === 'low') reasons.push('Lowest deployment risk');
  if (reasons.length === 0) reasons.push('Highest composite score across all dimensions');

  return {
    scenarios,
    categories,
    winner: { scenarioId: scored[0].id, confidence, reasons },
    radarData,
  };
}

function buildCategory(
  label: string,
  scenarios: Scenario[],
  extract: (s: Scenario) => string,
): ComparisonCategory {
  return {
    key: label.toLowerCase().replace(/\s+/g, '_'),
    label,
    values: scenarios.map(s => ({
      scenarioId: s.id,
      value: extract(s),
      isWinner: false,
    })),
  };
}

function buildNumericCategory(
  label: string,
  scenarios: Scenario[],
  extract: (s: Scenario) => number,
  suffix: string,
  higherIsBetter: boolean,
  format?: (v: number) => string,
): ComparisonCategory {
  const values = scenarios.map(s => ({ id: s.id, raw: extract(s) }));
  const best = higherIsBetter
    ? Math.max(...values.map(v => v.raw))
    : Math.min(...values.map(v => v.raw));

  return {
    key: label.toLowerCase().replace(/\s+/g, '_'),
    label,
    values: values.map(v => ({
      scenarioId: v.id,
      value: format ? format(v.raw) : `${v.raw}${suffix}`,
      isWinner: v.raw === best,
    })),
  };
}
