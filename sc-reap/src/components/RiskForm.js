import { ArrowRightCircle, Route } from "lucide-react";
import { useState } from "react";

export default function RiskForm({ ports, modes, onEvaluate, defaultValues, submitting }) {
  const [originId, setOriginId] = useState(defaultValues?.originId ?? "");
  const [destinationId, setDestinationId] = useState(defaultValues?.destinationId ?? "");
  const [modeId, setModeId] = useState(defaultValues?.modeId ?? "");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!originId || !destinationId || !modeId) return;
    onEvaluate({ originId, destinationId, modeId });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">航线风险查询</p>
          <h2 className="text-lg font-semibold text-white">港口风险评估表单</h2>
        </div>
        <Route className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-6 space-y-4">
        <label className="block text-sm text-slate-300">
          起始港口
          <select
            value={originId}
            onChange={(event) => setOriginId(event.target.value)}
            disabled={ports.length === 0 || submitting}
            className="mt-2 w-full rounded-xl border border-white/10 bg-navy-800 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400"
          >
            {ports.map((port) => (
              <option key={port.id} value={port.id}>
                {port.name} · {port.country}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm text-slate-300">
          目的港口
          <select
            value={destinationId}
            onChange={(event) => setDestinationId(event.target.value)}
            disabled={ports.length === 0 || submitting}
            className="mt-2 w-full rounded-xl border border-white/10 bg-navy-800 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400"
          >
            {ports.map((port) => (
              <option key={port.id} value={port.id}>
                {port.name} · {port.country}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm text-slate-300">
          运输方式
          <select
            value={modeId}
            onChange={(event) => setModeId(event.target.value)}
            disabled={modes.length === 0 || submitting}
            className="mt-2 w-full rounded-xl border border-white/10 bg-navy-800 px-3 py-2 text-sm text-white outline-none transition focus:border-sky-400"
          >
            {modes.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.name} · {mode.description}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        disabled={!originId || !destinationId || !modeId || submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
      >
        <ArrowRightCircle className="h-4 w-4" />
        {submitting ? "评估中..." : "开始评估"}
      </button>
    </form>
  );
}
