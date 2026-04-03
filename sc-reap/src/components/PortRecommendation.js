import { recommendAlternativePorts } from "@/lib/recommendation";
import { Lightbulb } from "lucide-react";
import { useMemo, useState } from "react";

const regions = ["全部", "亚太", "欧洲", "北美"];

export default function PortRecommendation({ ports, selection }) {
  const [region, setRegion] = useState("全部");
  const list = useMemo(
    () =>
      recommendAlternativePorts({
        ports,
        originId: selection.originId,
        currentDestinationId: selection.destinationId,
        region
      }),
    [ports, selection, region]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">多目标港口推荐</p>
          <h3 className="text-lg font-semibold text-white">备用港口排序建议</h3>
        </div>
        <Lightbulb className="h-5 w-5 text-sky-300" />
      </div>

      <label className="mt-5 block text-sm text-slate-300">
        推荐区域
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="mt-2 w-full rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm text-white"
        >
          {regions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-5 space-y-3">
        {list.map((item, index) => (
          <div
            key={item.id}
            className={`rounded-xl border p-4 ${index === 0 ? "border-emerald-400/40 bg-emerald-500/10" : "border-white/10 bg-navy-800/60"}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white">
                {index + 1}. {item.name} · {item.country}
              </span>
              <span className="text-sm text-slate-300">推荐分 {item.recommendationScore}</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-300">
              <span>风险 {item.combined}</span>
              <span>时效 {item.timeliness}</span>
              <span>成本 {item.cost}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
