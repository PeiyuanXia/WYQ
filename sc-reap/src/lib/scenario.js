import { SCENARIOS } from "@/data/scenarios";
import { runRouteAssessment } from "@/lib/risk";

const clamp = (value) => Math.max(0, Math.min(100, Math.round(value)));

export const resolveScenarioProfile = (id) =>
  SCENARIOS.find((item) => item.id === id) ?? SCENARIOS[0];

export const applyScenarioStress = (ports, scenarioId) => {
  const scenario = resolveScenarioProfile(scenarioId);
  return ports.map((port) => ({
    ...port,
    congestion: clamp(port.congestion * scenario.multipliers.congestion),
    weather: clamp(port.weather * scenario.multipliers.weather),
    political: clamp(port.political * scenario.multipliers.political)
  }));
};

export const runScenarioDrill = ({ scenarioId, selection, ports, modes }) => {
  const scenario = resolveScenarioProfile(scenarioId);
  const simulatedPorts = applyScenarioStress(ports, scenarioId);
  const base = runRouteAssessment({
    originId: selection.originId,
    destinationId: selection.destinationId,
    modeId: selection.modeId,
    ports,
    modes
  });
  const simulated = runRouteAssessment({
    originId: selection.originId,
    destinationId: selection.destinationId,
    modeId: selection.modeId,
    ports: simulatedPorts,
    modes
  });
  const score = Math.max(0, Math.min(100, simulated.score + scenario.routeBias));
  return {
    scenario,
    base,
    simulated: { ...simulated, score },
    delta: score - base.score,
    simulatedPorts
  };
};

export const getScenarioById = resolveScenarioProfile;
export const applyScenarioToPorts = applyScenarioStress;
export const simulateScenarioResult = runScenarioDrill;
