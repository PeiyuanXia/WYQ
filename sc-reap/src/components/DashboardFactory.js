import { GripVertical, LayoutGrid, Save } from "lucide-react";
import { useMemo, useState } from "react";

const STORAGE_KEY = "sc-reap-dashboard-layout";

const cardRegistry = [
  { id: "score", title: "综合评分", type: "number" },
  { id: "level", title: "风险等级", type: "text" },
  { id: "origin", title: "起始港口", type: "text" },
  { id: "destination", title: "目的港口", type: "text" },
  { id: "mode", title: "运输方式", type: "text" },
  { id: "factor-congestion", title: "拥堵因子", type: "number" },
  { id: "factor-weather", title: "气候因子", type: "number" },
  { id: "factor-political", title: "政治因子", type: "number" },
  { id: "history-count", title: "历史记录数", type: "number" }
];

const defaultLayout = cardRegistry.map((item) => item.id);

const readInitialLayout = () => {
  if (typeof window === "undefined") return { layout: defaultLayout, hidden: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { layout: defaultLayout, hidden: [] };
    const parsed = JSON.parse(raw);
    return {
      layout: Array.isArray(parsed.layout) ? parsed.layout : defaultLayout,
      hidden: Array.isArray(parsed.hidden) ? parsed.hidden : []
    };
  } catch (_error) {
    return { layout: defaultLayout, hidden: [] };
  }
};

const getCardValue = (cardId, ctx) => {
  if (cardId === "score") return `${ctx.result.score}`;
  if (cardId === "level") return ctx.result.level.label;
  if (cardId === "origin") return ctx.result.origin.name;
  if (cardId === "destination") return ctx.result.destination.name;
  if (cardId === "mode") return ctx.result.mode.name;
  if (cardId === "history-count") return `${ctx.history.length}`;
  if (cardId === "factor-congestion") return `${ctx.result.factors.find((f) => f.name === "拥堵")?.value ?? 0}`;
  if (cardId === "factor-weather") return `${ctx.result.factors.find((f) => f.name === "气候")?.value ?? 0}`;
  if (cardId === "factor-political") return `${ctx.result.factors.find((f) => f.name === "政治")?.value ?? 0}`;
  return "--";
};

export default function DashboardFactory({ result, history, onLog }) {
  const initial = readInitialLayout();
  const [layout, setLayout] = useState(initial.layout);
  const [hidden, setHidden] = useState(initial.hidden);
  const [draggingId, setDraggingId] = useState("");

  const visibleLayout = useMemo(
    () => layout.filter((id) => !hidden.includes(id)),
    [layout, hidden]
  );

  const ctx = { result, history };

  const handleDrop = (targetId) => {
    if (!draggingId || draggingId === targetId) return;
    setLayout((prev) => {
      const from = prev.indexOf(draggingId);
      const to = prev.indexOf(targetId);
      if (from < 0 || to < 0) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(from, 1);
      copy.splice(to, 0, moved);
      return copy;
    });
  };

  const saveLayout = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        layout,
        hidden
      })
    );
    if (onLog) onLog("保存看板布局", `可见卡片 ${visibleLayout.length}，隐藏卡片 ${hidden.length}`);
  };

  const resetLayout = () => {
    setLayout(defaultLayout);
    setHidden([]);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">指标看板工厂</p>
          <h3 className="text-lg font-semibold text-white">可配置卡片与布局保存</h3>
        </div>
        <LayoutGrid className="h-5 w-5 text-sky-300" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={saveLayout}
          className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-medium text-white"
        >
          <Save className="h-3.5 w-3.5" />
          保存布局
        </button>
        <button
          type="button"
          onClick={resetLayout}
          className="rounded-lg border border-white/20 bg-navy-800 px-3 py-1.5 text-xs text-slate-200"
        >
          重置布局
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visibleLayout.map((cardId) => {
          const card = cardRegistry.find((item) => item.id === cardId);
          if (!card) return null;
          return (
            <div
              key={card.id}
              draggable
              onDragStart={() => setDraggingId(card.id)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => handleDrop(card.id)}
              className="rounded-xl border border-white/10 bg-navy-800/60 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">{card.title}</p>
                <GripVertical className="h-4 w-4 text-slate-500" />
              </div>
              <p className="mt-2 text-2xl font-semibold text-white">{getCardValue(card.id, ctx)}</p>
              <button
                type="button"
                onClick={() => setHidden((prev) => [...prev, card.id])}
                className="mt-2 text-xs text-slate-400 hover:text-slate-200"
              >
                隐藏该卡片
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-navy-800/60 p-4">
        <p className="text-sm text-slate-300">隐藏卡片管理</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {hidden.length === 0 ? (
            <span className="text-xs text-slate-500">当前无隐藏卡片</span>
          ) : (
            hidden.map((id) => {
              const item = cardRegistry.find((x) => x.id === id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setHidden((prev) => prev.filter((x) => x !== id))}
                  className="rounded-md border border-white/20 bg-navy-900 px-2 py-1 text-xs text-slate-200"
                >
                  显示 {item?.title ?? id}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
