import { DEFAULT_ALERT_POLICIES, runAlertPolicyEvaluation } from "@/lib/rules";
import { BellRing, PlusCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const operators = [">", ">=", "<", "<=", "=="];
const metrics = [
  { id: "score", label: "综合分" },
  { id: "拥堵", label: "拥堵" },
  { id: "气候", label: "气候" },
  { id: "政治", label: "政治" }
];

export default function AlertRuleEngine({ result, onAlertsChange, onRulesChange }) {
  const [rules, setRules] = useState(DEFAULT_ALERT_POLICIES);
  const [draft, setDraft] = useState({
    name: "",
    metric: "score",
    operator: ">=",
    threshold: 70,
    severity: "中"
  });
  const evaluated = useMemo(() => runAlertPolicyEvaluation(rules, result), [rules, result]);

  useEffect(() => {
    if (onAlertsChange) onAlertsChange(evaluated);
  }, [evaluated, onAlertsChange]);

  useEffect(() => {
    if (onRulesChange) onRulesChange(rules);
  }, [rules, onRulesChange]);

  const addRule = () => {
    if (!draft.name.trim()) return;
    setRules((prev) => [...prev, { ...draft, id: `rule-${Date.now()}` }]);
    setDraft({ ...draft, name: "" });
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">预警规则引擎</p>
          <h3 className="text-lg font-semibold text-white">自定义触发条件</h3>
        </div>
        <BellRing className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 md:grid-cols-6">
        <input
          value={draft.name}
          onChange={(event) => setDraft((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="规则名称"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm md:col-span-2"
        />
        <select
          value={draft.metric}
          onChange={(event) => setDraft((prev) => ({ ...prev, metric: event.target.value }))}
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        >
          {metrics.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          value={draft.operator}
          onChange={(event) => setDraft((prev) => ({ ...prev, operator: event.target.value }))}
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        >
          {operators.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={draft.threshold}
          onChange={(event) => setDraft((prev) => ({ ...prev, threshold: Number(event.target.value) }))}
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={addRule}
          className="flex items-center justify-center gap-1 rounded-lg bg-sky-500 px-3 py-2 text-sm font-medium text-white"
        >
          <PlusCircle className="h-4 w-4" />
          新增
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {evaluated.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border p-4 text-sm ${
              item.hit ? "border-red-400/40 bg-red-500/10 text-red-100" : "border-white/10 bg-navy-800/60 text-slate-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{item.name}</span>
              <span className="text-xs">严重级别：{item.severity}</span>
            </div>
            <p className="mt-2 text-xs">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
