import { runRouteAssessment } from "@/lib/risk";

export const buildModeDecisionMatrix = ({ selection, ports, modes }) =>
  modes.map((mode) => {
    const result = runRouteAssessment({
      originId: selection.originId,
      destinationId: selection.destinationId,
      modeId: mode.id,
      ports,
      modes
    });
    const cost = mode.id === "air" ? 95 : mode.id === "sea" ? 55 : 70;
    const timeliness = mode.id === "air" ? 95 : mode.id === "sea" ? 60 : 78;
    return {
      modeId: mode.id,
      modeName: mode.name,
      score: result.score,
      level: result.level.label,
      cost,
      timeliness
    };
  });

export const pickBestModeByDecisionScore = (items) => {
  // 这里是“像人工评审那样打分”的近似逻辑：先看安全，再看时效，最后看成本。
  const weighted = items.map((item) => ({
    ...item,
    decisionScore: Math.round((100 - item.score) * 0.45 + item.timeliness * 0.35 + (100 - item.cost) * 0.2)
  }));
  weighted.sort((a, b) => b.decisionScore - a.decisionScore);
  return {
    ranked: weighted,
    best: weighted[0]
  };
};

export const compareModesForRoute = buildModeDecisionMatrix;
export const recommendMode = pickBestModeByDecisionScore;
