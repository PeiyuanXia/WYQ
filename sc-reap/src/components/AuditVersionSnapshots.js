import { composeThesisStyleReport } from "@/lib/report";
import { Files, GitCompare } from "lucide-react";
import { useMemo, useState } from "react";

const buildDiff = (oldData, newData) => {
  const oldText = JSON.stringify(oldData, null, 2);
  const newText = JSON.stringify(newData, null, 2);
  if (oldText === newText) return "两个版本内容一致，无差异。";
  return `--- 版本A ---\n${oldText}\n\n--- 版本B ---\n${newText}`;
};

export default function AuditVersionSnapshots({
  rules,
  ports,
  result,
  selection,
  portsById,
  modesById,
  alerts,
  scenarioResult,
  onLog
}) {
  const [ruleSnapshots, setRuleSnapshots] = useState([]);
  const [dataSnapshots, setDataSnapshots] = useState([]);
  const [reportSnapshots, setReportSnapshots] = useState([]);
  const [compareText, setCompareText] = useState("请选择两个版本进行比较。");
  const [versionA, setVersionA] = useState("");
  const [versionB, setVersionB] = useState("");

  const modeName = modesById[selection.modeId]?.name ?? selection.modeId;
  const currentReport = useMemo(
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

  const saveRuleVersion = () => {
    const next = {
      id: `rv-${Date.now()}`,
      createdAt: new Date().toLocaleString("zh-CN"),
      payload: rules
    };
    setRuleSnapshots((prev) => [next, ...prev].slice(0, 20));
    if (onLog) onLog("保存规则版本", `规则条数 ${rules.length}`);
  };

  const saveDataVersion = () => {
    const next = {
      id: `dv-${Date.now()}`,
      createdAt: new Date().toLocaleString("zh-CN"),
      payload: ports
    };
    setDataSnapshots((prev) => [next, ...prev].slice(0, 20));
    if (onLog) onLog("保存数据版本", `港口数量 ${ports.length}`);
  };

  const saveReportVersion = () => {
    const next = {
      id: `pv-${Date.now()}`,
      createdAt: new Date().toLocaleString("zh-CN"),
      payload: currentReport
    };
    setReportSnapshots((prev) => [next, ...prev].slice(0, 20));
    if (onLog) onLog("保存报告快照", `报告长度 ${currentReport.length}`);
  };

  const allVersions = [
    ...ruleSnapshots.map((item) => ({ ...item, type: "规则版本" })),
    ...dataSnapshots.map((item) => ({ ...item, type: "数据版本" })),
    ...reportSnapshots.map((item) => ({ ...item, type: "报告快照" }))
  ].sort((a, b) => String(b.id).localeCompare(String(a.id)));

  const compareSelected = () => {
    const a = allVersions.find((item) => item.id === versionA);
    const b = allVersions.find((item) => item.id === versionB);
    if (!a || !b) {
      setCompareText("版本选择不完整，请重新选择。");
      return;
    }
    if (a.type !== b.type) {
      setCompareText("暂不支持跨类型比较，请选择同类型版本。");
      return;
    }
    setCompareText(buildDiff(a.payload, b.payload));
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">审计与版本快照</p>
          <h3 className="text-lg font-semibold text-white">规则 / 数据 / 报告版本对比</h3>
        </div>
        <Files className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={saveRuleVersion} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs text-white">
          保存规则版本
        </button>
        <button type="button" onClick={saveDataVersion} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs text-white">
          保存数据版本
        </button>
        <button type="button" onClick={saveReportVersion} className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs text-white">
          保存报告快照
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-sm text-slate-200">版本列表</p>
          <div className="mt-2 max-h-60 space-y-2 overflow-auto">
            {allVersions.length === 0 ? (
              <p className="text-xs text-slate-500">暂无快照，先点击上方按钮保存。</p>
            ) : (
              allVersions.map((item) => (
                <div key={item.id} className="rounded-md border border-white/10 p-2 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>{item.type}</span>
                    <span>{item.createdAt}</span>
                  </div>
                  <p className="mt-1 text-slate-500">{item.id}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-sm text-slate-200">版本对比</p>
          <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2">
            <select value={versionA} onChange={(e) => setVersionA(e.target.value)} className="rounded-md border border-white/10 bg-navy-900 px-2 py-1.5 text-xs text-slate-200">
              <option value="">选择版本 A</option>
              {allVersions.map((item) => (
                <option key={`a-${item.id}`} value={item.id}>
                  {item.type} · {item.id}
                </option>
              ))}
            </select>
            <select value={versionB} onChange={(e) => setVersionB(e.target.value)} className="rounded-md border border-white/10 bg-navy-900 px-2 py-1.5 text-xs text-slate-200">
              <option value="">选择版本 B</option>
              {allVersions.map((item) => (
                <option key={`b-${item.id}`} value={item.id}>
                  {item.type} · {item.id}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={compareSelected}
            className="mt-2 inline-flex items-center gap-1 rounded-lg border border-white/20 bg-navy-900 px-3 py-1.5 text-xs text-slate-200"
          >
            <GitCompare className="h-3.5 w-3.5" />
            开始比较
          </button>
          <pre className="mt-2 max-h-60 overflow-auto rounded-md border border-white/10 bg-navy-900 p-3 text-[11px] text-slate-300">
            {compareText}
          </pre>
        </div>
      </div>
    </div>
  );
}
