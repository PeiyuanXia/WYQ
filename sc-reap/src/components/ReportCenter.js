import { composeThesisStyleReport, downloadText, toCsv } from "@/lib/report";
import { FileDown, FileSpreadsheet } from "lucide-react";
import { useMemo } from "react";

export default function ReportCenter({
  result,
  selection,
  portsById,
  modesById,
  history,
  alerts,
  scenarioResult
}) {
  const modeName = modesById[selection.modeId]?.name ?? selection.modeId;
  const reportText = useMemo(
    () =>
      composeThesisStyleReport({
        result,
        selection,
        portsById,
        modeName,
        alerts,
        scenarioResult
      }),
    [result, selection, portsById, modeName, alerts, scenarioResult]
  );

  const exportReport = () => {
    downloadText(`SC-REAP-风险评估报告-${Date.now()}.txt`, reportText);
  };

  const exportHistoryCsv = () => {
    const rows = history.map((item) => ({
      id: item.id,
      origin: portsById[item.originPortId]?.name ?? item.originPortId,
      destination: portsById[item.destinationPortId]?.name ?? item.destinationPortId,
      mode: modesById[item.modeId]?.name ?? item.modeId,
      score: item.score,
      level: item.levelLabel,
      createdAt: item.createdAt
    }));
    const csv = toCsv(rows);
    downloadText(`SC-REAP-历史记录-${Date.now()}.csv`, csv);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">报告中心</p>
          <h3 className="text-lg font-semibold text-white">导出评估报告</h3>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={exportReport}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white"
        >
          <FileDown className="h-4 w-4" />
          导出 TXT 报告
        </button>
        <button
          type="button"
          onClick={exportHistoryCsv}
          className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-navy-800 px-4 py-2 text-sm font-medium text-slate-200"
        >
          <FileSpreadsheet className="h-4 w-4" />
          导出 CSV 历史
        </button>
      </div>

      <pre className="mt-5 max-h-96 overflow-auto rounded-xl border border-white/10 bg-navy-900/70 p-4 text-xs text-slate-300">
        {reportText}
      </pre>
    </div>
  );
}
