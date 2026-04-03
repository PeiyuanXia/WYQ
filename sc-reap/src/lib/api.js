const parseJson = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "请求失败");
  }
  return data;
};

export const fetchPorts = async () => {
  const response = await fetch("/api/ports");
  const data = await parseJson(response);
  return data.data ?? [];
};

export const fetchTransportModes = async () => {
  const response = await fetch("/api/transport-modes");
  const data = await parseJson(response);
  return data.data ?? [];
};

export const evaluateRisk = async (payload) => {
  const response = await fetch("/api/risk/evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await parseJson(response);
  return data.data;
};

export const fetchRiskHistory = async (limit = 6) => {
  const response = await fetch(`/api/risk/history?limit=${limit}`);
  const data = await parseJson(response);
  return data.data ?? [];
};
