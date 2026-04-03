import { Navigation } from "lucide-react";

export default function RouteDetails({ result }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">航线信息</p>
          <h3 className="text-lg font-semibold text-white">当前评估航线</h3>
        </div>
        <Navigation className="h-5 w-5 text-sky-300" />
      </div>
      <div className="mt-5 grid gap-4 text-sm text-slate-200">
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs uppercase text-slate-400">起始港口</p>
          <p className="mt-2 text-base font-semibold">{result.origin.name}</p>
          <p className="text-xs text-slate-400">{result.origin.country}</p>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
            <span>拥堵 {result.origin.congestion}</span>
            <span>气候 {result.origin.weather}</span>
            <span>政治 {result.origin.political}</span>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs uppercase text-slate-400">目的港口</p>
          <p className="mt-2 text-base font-semibold">{result.destination.name}</p>
          <p className="text-xs text-slate-400">{result.destination.country}</p>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
            <span>拥堵 {result.destination.congestion}</span>
            <span>气候 {result.destination.weather}</span>
            <span>政治 {result.destination.political}</span>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-xs uppercase text-slate-400">运输方式</p>
          <p className="mt-2 text-base font-semibold">{result.mode.name}</p>
          <p className="text-xs text-slate-400">{result.mode.description}</p>
        </div>
      </div>
    </div>
  );
}
