import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { Activity } from "lucide-react";

export default function RiskFactorsChart({ factors }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">风险因子拆解</p>
          <h3 className="text-lg font-semibold text-white">关键维度得分</h3>
        </div>
        <Activity className="h-5 w-5 text-sky-300" />
      </div>
      <div className="mt-6 h-56 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={factors} margin={{ left: -20, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
            <XAxis dataKey="name" stroke="rgba(148, 163, 184, 0.8)" />
            <YAxis stroke="rgba(148, 163, 184, 0.8)" />
            <Tooltip
              contentStyle={{
                background: "rgba(15, 23, 42, 0.9)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                borderRadius: "12px"
              }}
            />
            <Bar dataKey="value" fill="#38bdf8" radius={[8, 8, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
