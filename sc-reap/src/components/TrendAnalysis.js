import { buildTrendSeries } from "@/lib/trend";
import { ActivitySquare } from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { useMemo } from "react";

export default function TrendAnalysis({ history, currentScore }) {
  const series = useMemo(() => buildTrendSeries(history, currentScore), [history, currentScore]);

  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">历史趋势与回溯分析</p>
          <h3 className="text-lg font-semibold text-white">风险变化曲线</h3>
        </div>
        <ActivitySquare className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-5 h-72 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="label" stroke="rgba(148,163,184,0.8)" />
            <YAxis stroke="rgba(148,163,184,0.8)" />
            <Tooltip
              contentStyle={{
                background: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                borderRadius: "10px"
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="score" name="综合分" stroke="#38bdf8" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="congestion" name="拥堵" stroke="#f97316" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="weather" name="气候" stroke="#34d399" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="political" name="政治" stroke="#f43f5e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
