import { ROLES } from "@/lib/authz";
import { Shield } from "lucide-react";

export default function AccessControlCenter({ role, setRole, counts }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">用户与权限中心</p>
          <h3 className="text-lg font-semibold text-white">角色切换与可见范围</h3>
        </div>
        <Shield className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-5 grid gap-3">
        {ROLES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRole(item.id)}
            className={`rounded-xl border p-4 text-left ${
              role === item.id ? "border-sky-400/50 bg-sky-500/10" : "border-white/10 bg-navy-800/60"
            }`}
          >
            <p className="text-sm font-medium text-white">{item.name}</p>
            <p className="mt-1 text-xs text-slate-400">{item.description}</p>
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-slate-300">
        <div className="rounded-lg border border-white/10 bg-navy-800/60 p-3">可访问功能：{counts.allowed}</div>
        <div className="rounded-lg border border-white/10 bg-navy-800/60 p-3">受限功能：{counts.denied}</div>
      </div>
    </div>
  );
}
