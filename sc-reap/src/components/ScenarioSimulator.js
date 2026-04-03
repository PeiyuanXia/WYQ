import { FlaskConical, PlayCircle } from "lucide-react";
import { SCENARIOS } from "@/data/scenarios";
import { runScenarioDrill } from "@/lib/scenario";
import { useEffect, useMemo, useState } from "react";

export default function ScenarioSimulator({ selection, ports, modes, onScenarioChange }) {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const simulation = useMemo(
    () => runScenarioDrill({ scenarioId, selection, ports, modes }),
    [scenarioId, selection, ports, modes]
  );

  useEffect(() => {
    if (onScenarioChange) onScenarioChange(simulation);
  }, [simulation, onScenarioChange]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">风险情景模拟中心</p>
          <h3 className="text-lg font-semibold text-white">突发事件压力测试</h3>
        </div>
        <FlaskConical className="h-5 w-5 text-sky-300" />
      </div>

      <label className="mt-6 block text-sm text-slate-300">
        选择模拟情景
        <select
          value={scenarioId}
          onChange={(event) => setScenarioId(event.target.value)}
          className="mt-2 w-full rounded-xl border border-white/10 bg-navy-800 px-3 py-2 text-sm text-white outline-none focus:border-sky-400"
        >
          {SCENARIOS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} · {item.description}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs text-slate-400">基准评分</p>
          <p className="mt-2 text-2xl font-semibold text-white">{simulation.base.score}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs text-slate-400">模拟评分</p>
          <p className="mt-2 text-2xl font-semibold text-white">{simulation.simulated.score}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs text-slate-400">变化幅度</p>
          <p className={`mt-2 text-2xl font-semibold ${simulation.delta > 0 ? "text-red-300" : "text-emerald-300"}`}>
            {simulation.delta > 0 ? "+" : ""}
            {simulation.delta}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-navy-800/60 p-4 text-sm text-slate-200">
        <div className="flex items-center gap-2 text-sky-200">
          <PlayCircle className="h-4 w-4" />
          <span>模拟解读</span>
        </div>
        <p className="mt-2">
          当前情景为“{simulation.scenario.name}”，预计风险评分
          {simulation.delta >= 0 ? "上升" : "下降"}
          {Math.abs(simulation.delta)} 分。建议根据变化幅度调整缓冲库存和备选港口策略。
        </p>
      </div>
    </div>
  );
}
