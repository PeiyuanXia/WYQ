import { calculatePortRisk } from "@/lib/risk";

const regionMap = {
  亚太: ["中国", "新加坡", "日本", "韩国", "马来西亚"],
  欧洲: ["荷兰", "德国", "比利时", "法国", "英国"],
  北美: ["美国", "加拿大", "墨西哥"]
};

const getRegionPorts = (ports, region) => {
  if (region === "全部") return ports;
  const countries = regionMap[region] ?? [];
  return ports.filter((port) => countries.includes(port.country));
};

export const recommendAlternativePorts = ({ ports, originId, currentDestinationId, region }) => {
  const origin = ports.find((item) => item.id === originId) ?? ports[0];
  const candidates = getRegionPorts(
    ports.filter((item) => item.id !== origin.id),
    region
  );

  return candidates
    .map((port) => {
      const risk = calculatePortRisk(port);
      const originRisk = calculatePortRisk(origin);
      const combined = Math.round((risk + originRisk) / 2);
      const sameAsCurrent = port.id === currentDestinationId;
      const cost = Math.max(35, Math.min(95, Math.round(40 + risk * 0.6 + (sameAsCurrent ? 0 : 5))));
      const timeliness = Math.max(30, Math.min(98, Math.round(95 - risk * 0.5 - (sameAsCurrent ? 0 : 4))));
      const recommendationScore = Math.round((100 - combined) * 0.5 + timeliness * 0.3 + (100 - cost) * 0.2);
      return {
        ...port,
        combined,
        cost,
        timeliness,
        recommendationScore,
        sameAsCurrent
      };
    })
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, 5);
};
