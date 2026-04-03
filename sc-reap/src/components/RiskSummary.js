import { AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";

const levelIcon = {
  low: ShieldCheck,
  medium: AlertTriangle,
  high: ShieldAlert
};

export default function RiskSummary({ result }) {
  const Icon = levelIcon[result.level.id] ?? ShieldCheck;

  return (
    <div className={`rounded-2xl border ${result.level.border} ${result.level.bg} p-6 shadow-lg`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">评估结论</p>
          <h3 className={`text-lg font-semibold ${result.level.text}`}>{result.level.label}</h3>
        </div>
        <Icon className={`h-6 w-6 ${result.level.text}`} />
      </div>

      <div className="mt-4 grid gap-3 text-sm text-slate-200">
        <div className="flex items-center justify-between">
          <span>起始港风险</span>
          <span className="font-semibold">{result.originRisk}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>目的港风险</span>
          <span className="font-semibold">{result.destinationRisk}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>运输方式权重</span>
          <span className="font-semibold">{result.mode.weight.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base">
          <span>综合评分</span>
          <span className="font-semibold">{result.score}</span>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-navy-800/60 p-4 text-sm text-slate-200">
        <p className="text-xs uppercase text-slate-400">优化建议</p>
        <p className="mt-2">{result.advice}</p>
      </div>
    </div>
  );
}
