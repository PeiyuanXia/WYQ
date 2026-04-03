import { Clock3 } from "lucide-react";

export default function RiskHistory({ history, portsById, modesById }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">评估历史</p>
          <h3 className="text-lg font-semibold text-white">最近评估记录</h3>
        </div>
        <Clock3 className="h-5 w-5 text-sky-300" />
      </div>
      <div className="mt-5 space-y-3">
        {history.length === 0 ? (
          <p className="rounded-xl border border-white/10 bg-navy-800/60 p-4 text-sm text-slate-300">
            暂无历史记录，先点击左侧“开始评估”生成一条记录。
          </p>
        ) : (
          history.map((item) => (
            <div key={item.id} className="rounded-xl border border-white/10 bg-navy-800/60 p-4 text-sm">
              <div className="flex items-center justify-between text-slate-200">
                <span>
                  {portsById[item.originPortId]?.name ?? item.originPortId} →{" "}
                  {portsById[item.destinationPortId]?.name ?? item.destinationPortId}
                </span>
                <span className="font-semibold">{item.score}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>{modesById[item.modeId]?.name ?? item.modeId}</span>
                <span>{item.levelLabel}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
