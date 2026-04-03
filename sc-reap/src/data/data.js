export const PORTS = [
  {
    id: "shanghai",
    name: "上海港",
    country: "中国",
    congestion: 20,
    weather: 10,
    political: 5
  },
  {
    id: "shenzhen",
    name: "深圳港",
    country: "中国",
    congestion: 35,
    weather: 18,
    political: 8
  },
  {
    id: "ningbo",
    name: "宁波舟山港",
    country: "中国",
    congestion: 28,
    weather: 16,
    political: 6
  },
  {
    id: "los-angeles",
    name: "洛杉矶港",
    country: "美国",
    congestion: 85,
    weather: 30,
    political: 15
  },
  {
    id: "rotterdam",
    name: "鹿特丹港",
    country: "荷兰",
    congestion: 55,
    weather: 22,
    political: 12
  },
  {
    id: "hamburg",
    name: "汉堡港",
    country: "德国",
    congestion: 48,
    weather: 25,
    political: 14
  },
  {
    id: "singapore",
    name: "新加坡港",
    country: "新加坡",
    congestion: 62,
    weather: 20,
    political: 10
  }
];

export const TRANSPORT_MODES = [
  {
    id: "sea",
    name: "海运",
    weight: 1.0,
    description: "成本稳定，受港口拥堵影响较大"
  },
  {
    id: "air",
    name: "空运",
    weight: 0.85,
    description: "时效优势明显，受天气影响较大"
  },
  {
    id: "rail",
    name: "铁路",
    weight: 0.9,
    description: "跨境段受政策影响较大"
  }
];

export const RISK_LEVELS = [
  {
    id: "low",
    label: "低风险",
    min: 0,
    max: 40,
    color: "emerald",
    text: "text-emerald-300",
    bg: "bg-emerald-500/10",
    border: "border-emerald-400/40"
  },
  {
    id: "medium",
    label: "中风险",
    min: 40,
    max: 70,
    color: "amber",
    text: "text-amber-300",
    bg: "bg-amber-500/10",
    border: "border-amber-400/40"
  },
  {
    id: "high",
    label: "高风险",
    min: 70,
    max: 101,
    color: "red",
    text: "text-red-300",
    bg: "bg-red-500/10",
    border: "border-red-400/40"
  }
];
