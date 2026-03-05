import type { Scenario } from './types';

const STORAGE_KEY = 'scenario-studio-scenarios';

const SCENARIO_COLORS = [
  '#2962FF', '#7C4DFF', '#00BCD4', '#FF9100', '#00C853',
  '#FF1744', '#AA00FF', '#3D5AFE', '#1DE9B6', '#FF6D00',
];

export function generateId(): string {
  return `sc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function pickColor(existingScenarios: Scenario[]): string {
  const used = new Set(existingScenarios.map(s => s.color));
  return SCENARIO_COLORS.find(c => !used.has(c)) ?? SCENARIO_COLORS[existingScenarios.length % SCENARIO_COLORS.length];
}

export function loadScenarios(): Scenario[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveScenarios(scenarios: Scenario[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));
}

export function addScenario(scenario: Scenario): Scenario[] {
  const all = loadScenarios();
  all.push(scenario);
  saveScenarios(all);
  return all;
}

export function updateScenario(scenario: Scenario): Scenario[] {
  const all = loadScenarios();
  const idx = all.findIndex(s => s.id === scenario.id);
  if (idx >= 0) all[idx] = scenario;
  saveScenarios(all);
  return all;
}

export function deleteScenario(id: string): Scenario[] {
  const all = loadScenarios().filter(s => s.id !== id);
  saveScenarios(all);
  return all;
}

export function duplicateScenario(id: string): Scenario[] {
  const all = loadScenarios();
  const original = all.find(s => s.id === id);
  if (!original) return all;
  const copy: Scenario = {
    ...original,
    id: generateId(),
    input: { ...original.input, name: `${original.input.name} (copy)` },
    color: pickColor(all),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  all.push(copy);
  saveScenarios(all);
  return all;
}
