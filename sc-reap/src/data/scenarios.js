export const SCENARIOS = [
  {
    id: "normal",
    name: "常态运行",
    description: "港口运行稳定，维持基础风险水平",
    multipliers: { congestion: 1, weather: 1, political: 1 },
    routeBias: 0
  },
  {
    id: "red-sea",
    name: "红海危机升级",
    description: "地缘冲突导致绕航和通行不确定性提升",
    multipliers: { congestion: 1.2, weather: 1.05, political: 1.5 },
    routeBias: 8
  },
  {
    id: "typhoon",
    name: "台风季冲击",
    description: "极端天气频发，时效波动显著",
    multipliers: { congestion: 1.1, weather: 1.7, political: 1 },
    routeBias: 6
  },
  {
    id: "strike",
    name: "港口罢工",
    description: "装卸效率下降，拥堵指数快速攀升",
    multipliers: { congestion: 1.8, weather: 1, political: 1.2 },
    routeBias: 12
  },
  {
    id: "policy-tightening",
    name: "海关政策收紧",
    description: "查验率提升，通关时间增加",
    multipliers: { congestion: 1.15, weather: 1, political: 1.6 },
    routeBias: 10
  }
];
