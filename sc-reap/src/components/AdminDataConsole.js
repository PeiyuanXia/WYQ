import { Settings2 } from "lucide-react";
import { useEffect, useState } from "react";

const emptyPort = {
  id: "",
  name: "",
  country: "",
  congestion: 0,
  weather: 0,
  political: 0
};

export default function AdminDataConsole({ ports, onApplyPorts }) {
  const [draft, setDraft] = useState(emptyPort);
  const [localPorts, setLocalPorts] = useState(ports);

  useEffect(() => {
    setLocalPorts(ports);
  }, [ports]);

  const addPort = () => {
    if (!draft.id || !draft.name) return;
    const item = {
      ...draft,
      congestion: Number(draft.congestion),
      weather: Number(draft.weather),
      political: Number(draft.political)
    };
    setLocalPorts((prev) => [...prev.filter((p) => p.id !== item.id), item]);
    setDraft(emptyPort);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">数据管理后台</p>
          <h3 className="text-lg font-semibold text-white">港口数据维护</h3>
        </div>
        <Settings2 className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2 md:grid-cols-6">
        <input
          value={draft.id}
          onChange={(e) => setDraft((prev) => ({ ...prev, id: e.target.value }))}
          placeholder="id"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <input
          value={draft.name}
          onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="港口名"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <input
          value={draft.country}
          onChange={(e) => setDraft((prev) => ({ ...prev, country: e.target.value }))}
          placeholder="国家"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <input
          type="number"
          value={draft.congestion}
          onChange={(e) => setDraft((prev) => ({ ...prev, congestion: e.target.value }))}
          placeholder="拥堵"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <input
          type="number"
          value={draft.weather}
          onChange={(e) => setDraft((prev) => ({ ...prev, weather: e.target.value }))}
          placeholder="天气"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
        <input
          type="number"
          value={draft.political}
          onChange={(e) => setDraft((prev) => ({ ...prev, political: e.target.value }))}
          placeholder="政治"
          className="rounded-lg border border-white/10 bg-navy-800 px-3 py-2 text-sm"
        />
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={addPort}
          className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-white"
        >
          添加/覆盖港口
        </button>
        <button
          type="button"
          onClick={() => onApplyPorts(localPorts)}
          className="rounded-lg border border-white/20 bg-navy-800 px-4 py-2 text-sm font-medium text-slate-200"
        >
          应用到当前会话
        </button>
      </div>

      <div className="mt-5 max-h-72 space-y-2 overflow-auto">
        {localPorts.map((port) => (
          <div key={port.id} className="rounded-lg border border-white/10 bg-navy-800/60 p-3 text-xs text-slate-300">
            {port.name}({port.country}) · 拥堵 {port.congestion} / 气候 {port.weather} / 政治 {port.political}
          </div>
        ))}
      </div>
    </div>
  );
}
