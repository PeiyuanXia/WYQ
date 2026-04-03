import { Globe2, ShieldAlert } from "lucide-react";

export default function Header() {
  const today = new Date();
  const dateLabel = today.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  });

  return (
    <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300 shadow-glow">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-slate-400">SC-REAP 供应链风险评估</p>
          <h1 className="text-2xl font-semibold text-white">供应链突发事件风险评估仪表盘</h1>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
        <Globe2 className="h-4 w-4 text-sky-300" />
        <span>{dateLabel}</span>
      </div>
    </header>
  );
}
