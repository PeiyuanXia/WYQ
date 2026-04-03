import { PORTS, TRANSPORT_MODES } from "@/data/data";
import { hasDatabase, prisma } from "@/lib/prisma";

const mockHistory = [];

const toPortDTO = (port) => ({
  id: port.id,
  name: port.name,
  country: port.country,
  congestion: port.congestion,
  weather: port.weather,
  political: port.political
});

const toModeDTO = (mode) => ({
  id: mode.id,
  name: mode.name,
  weight: mode.weight,
  description: mode.description
});

const toHistoryDTO = (record) => ({
  id: record.id,
  originPortId: record.originPortId,
  destinationPortId: record.destinationPortId,
  modeId: record.modeId,
  score: record.score,
  levelId: record.levelId,
  levelLabel: record.levelLabel,
  factors: Array.isArray(record.factorsJson) ? record.factorsJson : [],
  advice: record.advice,
  createdAt: record.createdAt
});

export const getPorts = async () => {
  if (!hasDatabase) return PORTS.map(toPortDTO);
  const ports = await prisma.port.findMany({ orderBy: { name: "asc" } });
  if (ports.length === 0) return PORTS.map(toPortDTO);
  return ports.map(toPortDTO);
};

export const getTransportModes = async () => {
  if (!hasDatabase) return TRANSPORT_MODES.map(toModeDTO);
  const modes = await prisma.transportMode.findMany({ orderBy: { name: "asc" } });
  if (modes.length === 0) return TRANSPORT_MODES.map(toModeDTO);
  return modes.map(toModeDTO);
};

export const createRiskRecord = async (payload) => {
  if (!hasDatabase) {
    const record = {
      id: `mock-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString()
    };
    mockHistory.unshift(record);
    return record;
  }

  const record = await prisma.riskRecord.create({
    data: {
      originPortId: payload.originPortId,
      destinationPortId: payload.destinationPortId,
      modeId: payload.modeId,
      score: payload.score,
      levelId: payload.levelId,
      levelLabel: payload.levelLabel,
      factorsJson: payload.factors,
      advice: payload.advice
    }
  });
  return toHistoryDTO(record);
};

export const getRiskHistory = async (limit = 20) => {
  if (!hasDatabase) return mockHistory.slice(0, limit);

  const records = await prisma.riskRecord.findMany({
    take: limit,
    orderBy: { createdAt: "desc" }
  });
  return records.map(toHistoryDTO);
};
