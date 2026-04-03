import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { Gauge } from "lucide-react";

export default function RiskGauge({ score, level }) {
  const data = [
    {
      name: "risk",
      value: score,
      fill: level.id === "high" ? "#f87171" : level.id === "medium" ? "#fbbf24" : "#34d399"
    }
  ];

  return (
    <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">综合风险评分</p>
          <h3 className="text-lg font-semibold text-white">风险仪表盘</h3>
        </div>
        <Gauge className="h-5 w-5 text-sky-300" />
      </div>
      <div className="relative mt-6 h-56 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="80%"
            innerRadius="70%"
            outerRadius="100%"
            barSize={20}
            data={data}
            startAngle={180}
            endAngle={0}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar background dataKey="value" cornerRadius={10} isAnimationActive={false} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-x-0 bottom-6 text-center">
          <p className="text-4xl font-semibold text-white">{score}</p>
          <p className={`mt-1 text-sm font-medium ${level.text}`}>{level.label}</p>
        </div>
      </div>
    </div>
  );
}
