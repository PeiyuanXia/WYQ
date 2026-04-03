import { ScrollText } from "lucide-react";

export default function OperationLogs({ logs }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">操作日志中心</p>
          <h3 className="text-lg font-semibold text-white">关键动作追踪</h3>
        </div>
        <ScrollText className="h-5 w-5 text-sky-300" />
      </div>
      <div className="mt-5 max-h-96 space-y-2 overflow-auto">
        {logs.length === 0 ? (
          <p className="rounded-lg border border-white/10 bg-navy-800/60 p-4 text-sm text-slate-300">
            暂无日志，执行评估或切换角色后将自动记录。
          </p>
        ) : (
          logs.map((item) => (
            <div key={item.id} className="rounded-lg border border-white/10 bg-navy-800/60 p-3 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span>{item.action}</span>
                <span>{item.time}</span>
              </div>
              <p className="mt-1 text-slate-400">{item.detail}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
