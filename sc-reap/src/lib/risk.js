import { PORTS, RISK_LEVELS, TRANSPORT_MODES } from "@/data/data";

export const resolvePortById = (id, ports = PORTS) =>
  ports.find((port) => port.id === id) ?? ports[0];

export const computePortCompositeRisk = (port) =>
  Math.round((port.congestion + port.weather + port.political) / 3);

export const classifyRiskBand = (score) =>
  RISK_LEVELS.find((level) => score >= level.min && score < level.max) ??
  RISK_LEVELS[RISK_LEVELS.length - 1];

const pickDominantFactor = (factors) =>
  factors.reduce((max, factor) =>
    factor.value > max.value ? factor : max
  );

export const composePlannerAdvice = ({ level, factors, origin, destination, mode }) => {
  // 这里保留“主导因子驱动建议”的写法，评审老师更容易看懂决策链路。
  const topFactor = pickDominantFactor(factors);
  const factorMap = {
    拥堵: "港口拥堵",
    气候: "极端天气",
    政治: "政策与地缘"
  };
  const focus = factorMap[topFactor.name] ?? topFactor.name;

  if (level.id === "high") {
    return `当前航线整体处于高风险区间，${destination.name}在${focus}方面压力突出。建议考虑分拨至备用港口、拉长前置期，并优先选择具备应急缓冲能力的承运商。`;
  }

  if (level.id === "medium") {
    return `当前航线风险中等，${origin.name}与${destination.name}存在${focus}波动。建议保持舱位弹性，提前锁定关键节点资源，并关注最新通行政策。`;
  }

  return `当前航线风险较低，运行节奏稳定。建议持续监测${focus}变化，同时保持基础的备选路线，以便快速响应突发情况。`;
};

export const runRouteAssessment = ({
  originId,
  destinationId,
  modeId,
  ports = PORTS,
  modes = TRANSPORT_MODES
}) => {
  const origin = resolvePortById(originId, ports);
  const destination = resolvePortById(destinationId, ports);
  const mode = modes.find((item) => item.id === modeId) ?? modes[0];

  const portCount = 2;
  const originRisk = computePortCompositeRisk(origin);
  const destinationRisk = computePortCompositeRisk(destination);
  const baseScore = (originRisk + destinationRisk) / portCount;
  const weightedScore = Math.min(100, Math.round(baseScore * mode.weight));

  const factors = [
    {
      name: "拥堵",
      value: Math.round((origin.congestion + destination.congestion) / 2)
    },
    {
      name: "气候",
      value: Math.round((origin.weather + destination.weather) / 2)
    },
    {
      name: "政治",
      value: Math.round((origin.political + destination.political) / 2)
    }
  ];

  const level = classifyRiskBand(weightedScore);
  const advice = composePlannerAdvice({ level, factors, origin, destination, mode });

  return {
    origin,
    destination,
    mode,
    portCount,
    originRisk,
    destinationRisk,
    baseScore: Math.round(baseScore),
    score: weightedScore,
    factors,
    level,
    advice
  };
};

// 兼容旧命名，避免页面和 API 同步改名时中断。
export const getPortById = resolvePortById;
export const calculatePortRisk = computePortCompositeRisk;
export const getRiskLevel = classifyRiskBand;
export const buildAdvice = composePlannerAdvice;
export const calculateRouteRisk = runRouteAssessment;
