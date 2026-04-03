export const ROLES = [
  {
    id: "admin",
    name: "管理员",
    description: "可访问全部模块，允许维护基础数据"
  },
  {
    id: "analyst",
    name: "分析员",
    description: "可评估风险、查看趋势、导出报告"
  },
  {
    id: "viewer",
    name: "访客",
    description: "仅查看总览、仪表盘和历史记录"
  }
];

export const FEATURE_ACCESS = {
  overview: ["admin", "analyst", "viewer"],
  form: ["admin", "analyst"],
  gauge: ["admin", "analyst", "viewer"],
  factors: ["admin", "analyst", "viewer"],
  summary: ["admin", "analyst", "viewer"],
  route: ["admin", "analyst", "viewer"],
  ports: ["admin", "analyst", "viewer"],
  history: ["admin", "analyst", "viewer"],
  scenario: ["admin", "analyst"],
  rules: ["admin", "analyst"],
  trend: ["admin", "analyst"],
  comparison: ["admin", "analyst"],
  report: ["admin", "analyst"],
  admin: ["admin"],
  recommendation: ["admin", "analyst"],
  access: ["admin"],
  logs: ["admin", "analyst"],
  notification: ["admin", "analyst"],
  "dashboard-factory": ["admin", "analyst"],
  audit: ["admin"]
};

export const canAccess = (role, featureId) => {
  const allow = FEATURE_ACCESS[featureId] ?? ["admin"];
  return allow.includes(role);
};
