import { Anchor } from "lucide-react";

export default function PortList({ ports }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">港口风险快照</p>
          <h3 className="text-lg font-semibold text-white">全球主要港口监测</h3>
        </div>
        <Anchor className="h-5 w-5 text-sky-300" />
      </div>
      <div className="mt-5 space-y-4">
        {ports.map((port) => (
          <div key={port.id} className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
            <div className="flex items-center justify-between text-sm text-slate-200">
              <span>
                {port.name} · {port.country}
              </span>
              <span className="font-semibold">{port.score}</span>
            </div>
            <div className="mt-3 h-2 w-full rounded-full bg-navy-700">
              <div
                className={`h-2 rounded-full ${
                  port.score >= 70 ? "bg-red-400" : port.score >= 40 ? "bg-amber-400" : "bg-emerald-400"
                }`}
                style={{ width: `${port.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
