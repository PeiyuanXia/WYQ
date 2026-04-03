export const composeThesisStyleReport = ({ result, selection, portsById, modeName, alerts, scenarioResult }) => {
  const origin = portsById[selection.originId]?.name ?? selection.originId;
  const destination = portsById[selection.destinationId]?.name ?? selection.destinationId;
  const alertLines = alerts
    .filter((item) => item.hit)
    .map((item) => `- [${item.severity}] ${item.message}`);

  const scenarioLine = scenarioResult
    ? `已应用情景：${scenarioResult.scenario.name}，模拟分数 ${scenarioResult.simulated.score}（变化 ${scenarioResult.delta > 0 ? "+" : ""}${scenarioResult.delta}）`
    : "未应用情景模拟";

  return [
    "SC-REAP 供应链风险评估报告",
    "=========================",
    `航线：${origin} -> ${destination}`,
    `运输方式：${modeName}`,
    `综合评分：${result.score}`,
    `风险等级：${result.level.label}`,
    "",
    "因子拆解：",
    ...result.factors.map((item) => `- ${item.name}：${item.value}`),
    "",
    `优化建议：${result.advice}`,
    "",
    `情景模拟：${scenarioLine}`,
    "",
    "预警命中：",
    ...(alertLines.length > 0 ? alertLines : ["- 无"]),
    "",
    `生成时间：${new Date().toLocaleString("zh-CN")}`
  ].join("\n");
};

export const downloadText = (filename, content) => {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const toCsv = (rows) => {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const lines = rows.map((row) =>
    headers
      .map((h) => {
        const raw = row[h] == null ? "" : String(row[h]);
        return `"${raw.replace(/"/g, '""')}"`;
      })
      .join(",")
  );
  return [headers.join(","), ...lines].join("\n");
};

export const buildReportText = composeThesisStyleReport;
