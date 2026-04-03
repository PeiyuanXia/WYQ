export const DEFAULT_ALERT_POLICIES = [
  {
    id: "rule-high-total",
    name: "综合高风险预警",
    metric: "score",
    operator: ">=",
    threshold: 70,
    severity: "高"
  },
  {
    id: "rule-congestion",
    name: "拥堵异常预警",
    metric: "拥堵",
    operator: ">=",
    threshold: 75,
    severity: "中"
  },
  {
    id: "rule-weather",
    name: "天气冲击预警",
    metric: "气候",
    operator: ">=",
    threshold: 65,
    severity: "中"
  }
];

const matchThreshold = (value, operator, threshold) => {
  if (operator === ">") return value > threshold;
  if (operator === ">=") return value >= threshold;
  if (operator === "<") return value < threshold;
  if (operator === "<=") return value <= threshold;
  if (operator === "==") return value === threshold;
  return false;
};

const resolveMetricValue = (result, metric) => {
  if (metric === "score") return result.score;
  return result.factors.find((item) => item.name === metric)?.value ?? 0;
};

export const runAlertPolicyEvaluation = (rules, result) =>
  rules.map((rule) => {
    const value = resolveMetricValue(result, rule.metric);
    const hit = matchThreshold(value, rule.operator, Number(rule.threshold));
    return {
      ...rule,
      value,
      hit,
      message: hit
        ? `${rule.name}已触发：当前${rule.metric === "score" ? "综合风险" : rule.metric}为${value}`
        : `${rule.name}未触发：当前值${value}`
    };
  });

export const DEFAULT_RULES = DEFAULT_ALERT_POLICIES;
export const evaluateRules = runAlertPolicyEvaluation;
