import { buildModeDecisionMatrix, pickBestModeByDecisionScore } from "@/lib/comparison";
import { GitCompareArrows } from "lucide-react";
import { useMemo } from "react";

export default function TransportComparison({ selection, ports, modes }) {
  const comparison = useMemo(
    () => buildModeDecisionMatrix({ selection, ports, modes }),
    [selection, ports, modes]
  );
  const recommendation = useMemo(() => pickBestModeByDecisionScore(comparison), [comparison]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">运输方案对比器</p>
          <h3 className="text-lg font-semibold text-white">海运 / 空运 / 铁路评估</h3>
        </div>
        <GitCompareArrows className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-5 space-y-3">
        {recommendation.ranked.map((item, index) => (
          <div
            key={item.modeId}
            className={`rounded-xl border p-4 ${
              index === 0 ? "border-emerald-400/40 bg-emerald-500/10" : "border-white/10 bg-navy-800/60"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium text-white">
                {index === 0 ? "推荐方案" : `候选方案 ${index + 1}`} · {item.modeName}
              </div>
              <div className="text-sm text-slate-300">决策评分：{item.decisionScore}</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-300">
              <span>风险 {item.score}</span>
              <span>时效 {item.timeliness}</span>
              <span>成本 {item.cost}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        决策评分计算：安全性(100-风险)*45% + 时效*35% + 成本友好度(100-成本)*20%
      </p>
    </div>
  );
}
