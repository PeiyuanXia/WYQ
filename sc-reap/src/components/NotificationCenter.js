import { Bell, BellOff, Mail, MessageSquare, ShieldAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "sc-reap-notification-center";

const defaultTemplates = [
  {
    id: "tpl-high-risk",
    name: "高风险告警模板",
    channel: "站内",
    content: "航线风险达到高风险阈值，请立即评估备用港口与运输策略。"
  },
  {
    id: "tpl-medium-risk",
    name: "中风险提醒模板",
    channel: "邮件",
    content: "航线风险处于中风险区间，请关注拥堵与天气波动。"
  }
];

const defaultSubs = [
  { id: "sub-inapp", channel: "站内", enabled: true },
  { id: "sub-email", channel: "邮件", enabled: false },
  { id: "sub-sms", channel: "短信", enabled: false }
];

const readInitialState = () => {
  if (typeof window === "undefined") {
    return {
      subscriptions: defaultSubs,
      templates: defaultTemplates,
      messages: [],
      suppressionMinutes: 30,
      lastSentAt: 0
    };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        subscriptions: defaultSubs,
        templates: defaultTemplates,
        messages: [],
        suppressionMinutes: 30,
        lastSentAt: 0
      };
    }
    const parsed = JSON.parse(raw);
    return {
      subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : defaultSubs,
      templates: Array.isArray(parsed.templates) ? parsed.templates : defaultTemplates,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      suppressionMinutes: typeof parsed.suppressionMinutes === "number" ? parsed.suppressionMinutes : 30,
      lastSentAt: typeof parsed.lastSentAt === "number" ? parsed.lastSentAt : 0
    };
  } catch (_error) {
    return {
      subscriptions: defaultSubs,
      templates: defaultTemplates,
      messages: [],
      suppressionMinutes: 30,
      lastSentAt: 0
    };
  }
};

export default function NotificationCenter({ alerts, onLog }) {
  const initial = readInitialState();
  const [subscriptions, setSubscriptions] = useState(initial.subscriptions);
  const [templates, setTemplates] = useState(initial.templates);
  const [messages, setMessages] = useState(initial.messages);
  const [suppressionMinutes, setSuppressionMinutes] = useState(initial.suppressionMinutes);
  const [lastSentAt, setLastSentAt] = useState(initial.lastSentAt);
  const [nowMs, setNowMs] = useState(0);
  const [templateDraft, setTemplateDraft] = useState({
    name: "",
    channel: "站内",
    content: ""
  });

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        subscriptions,
        templates,
        messages,
        suppressionMinutes,
        lastSentAt
      })
    );
  }, [subscriptions, templates, messages, suppressionMinutes, lastSentAt]);

  const unreadCount = useMemo(
    () => messages.filter((item) => !item.read).length,
    [messages]
  );
  const hitAlerts = useMemo(() => alerts.filter((item) => item.hit), [alerts]);
  const canSendNow = nowMs - lastSentAt > suppressionMinutes * 60 * 1000;

  const triggerNotification = () => {
    if (hitAlerts.length === 0) return;
    if (!canSendNow) return;

    const activeChannels = subscriptions.filter((item) => item.enabled);
    const chosenTemplate = templates[0];
    const created = activeChannels.map((sub) => ({
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      channel: sub.channel,
      title: `风险告警 · ${hitAlerts.length} 条`,
      content: chosenTemplate?.content ?? "检测到风险告警，请及时处理。",
      read: false,
      createdAt: new Date().toLocaleString("zh-CN")
    }));
    setMessages((prev) => [...created, ...prev].slice(0, 80));
    setLastSentAt(Date.now());
    if (onLog) {
      onLog("触发通知发送", `发送 ${created.length} 条，渠道=${activeChannels.map((c) => c.channel).join("/") || "无"}`);
    }
  };

  const markAllRead = () => {
    setMessages((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const addTemplate = () => {
    if (!templateDraft.name.trim() || !templateDraft.content.trim()) return;
    const next = {
      id: `tpl-${Date.now()}`,
      ...templateDraft
    };
    setTemplates((prev) => [next, ...prev]);
    setTemplateDraft({ name: "", channel: "站内", content: "" });
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">通知中心</p>
          <h3 className="text-lg font-semibold text-white">告警订阅与抑制策略</h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Bell className="h-4 w-4 text-sky-300" />
          未读 {unreadCount}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-sm font-medium text-white">告警订阅</p>
          <div className="mt-3 space-y-2">
            {subscriptions.map((sub) => (
              <label key={sub.id} className="flex items-center justify-between rounded-lg border border-white/10 p-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  {sub.channel === "邮件" ? <Mail className="h-4 w-4" /> : <MessageSquare className="h-4 w-4" />}
                  {sub.channel}
                </span>
                <input
                  type="checkbox"
                  checked={sub.enabled}
                  onChange={(event) =>
                    setSubscriptions((prev) =>
                      prev.map((item) =>
                        item.id === sub.id ? { ...item, enabled: event.target.checked } : item
                      )
                    )
                  }
                />
              </label>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-white/10 p-3 text-xs text-slate-400">
            告警抑制窗口（分钟）
            <input
              type="number"
              min={0}
              value={suppressionMinutes}
              onChange={(event) => setSuppressionMinutes(Number(event.target.value || 0))}
              className="mt-2 w-full rounded-md border border-white/10 bg-navy-900 px-2 py-1 text-slate-200"
            />
          </div>
          <button
            type="button"
            onClick={triggerNotification}
            className="mt-3 w-full rounded-lg bg-sky-500 px-3 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            disabled={hitAlerts.length === 0 || !canSendNow}
          >
            {canSendNow ? "发送当前告警" : "抑制中，暂不可发送"}
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-navy-800/60 p-4">
          <p className="text-sm font-medium text-white">消息模板</p>
          <div className="mt-3 grid grid-cols-1 gap-2">
            <input
              placeholder="模板名称"
              value={templateDraft.name}
              onChange={(e) => setTemplateDraft((prev) => ({ ...prev, name: e.target.value }))}
              className="rounded-md border border-white/10 bg-navy-900 px-2 py-1.5 text-sm text-slate-200"
            />
            <select
              value={templateDraft.channel}
              onChange={(e) => setTemplateDraft((prev) => ({ ...prev, channel: e.target.value }))}
              className="rounded-md border border-white/10 bg-navy-900 px-2 py-1.5 text-sm text-slate-200"
            >
              <option value="站内">站内</option>
              <option value="邮件">邮件</option>
              <option value="短信">短信</option>
            </select>
            <textarea
              rows={3}
              placeholder="模板内容"
              value={templateDraft.content}
              onChange={(e) => setTemplateDraft((prev) => ({ ...prev, content: e.target.value }))}
              className="rounded-md border border-white/10 bg-navy-900 px-2 py-1.5 text-sm text-slate-200"
            />
            <button
              type="button"
              onClick={addTemplate}
              className="rounded-lg border border-white/20 bg-navy-900 px-3 py-2 text-sm text-slate-200"
            >
              新增模板
            </button>
          </div>
          <div className="mt-3 max-h-36 space-y-2 overflow-auto">
            {templates.map((tpl) => (
              <div key={tpl.id} className="rounded-md border border-white/10 p-2 text-xs text-slate-300">
                <p className="font-medium">{tpl.name} · {tpl.channel}</p>
                <p className="mt-1 text-slate-400">{tpl.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-navy-800/60 p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium text-white">消息收件箱</p>
          <button type="button" onClick={markAllRead} className="text-xs text-sky-300">
            全部标记已读
          </button>
        </div>
        <div className="max-h-52 space-y-2 overflow-auto">
          {messages.length === 0 ? (
            <p className="rounded-md border border-white/10 p-3 text-sm text-slate-400">
              暂无消息，可先在“预警规则引擎”触发告警后在此发送。
            </p>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                type="button"
                onClick={() =>
                  setMessages((prev) =>
                    prev.map((item) => (item.id === msg.id ? { ...item, read: true } : item))
                  )
                }
                className={`w-full rounded-md border p-3 text-left text-xs ${
                  msg.read ? "border-white/10 text-slate-400" : "border-amber-400/40 bg-amber-500/10 text-amber-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{msg.title}</span>
                  <span>{msg.channel}</span>
                </div>
                <p className="mt-1">{msg.content}</p>
                <p className="mt-1 text-[11px] opacity-70">{msg.createdAt}</p>
              </button>
            ))
          )}
        </div>
        {hitAlerts.length > 0 ? (
          <p className="mt-3 inline-flex items-center gap-1 text-xs text-red-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            当前有 {hitAlerts.length} 条命中告警
          </p>
        ) : (
          <p className="mt-3 inline-flex items-center gap-1 text-xs text-emerald-300">
            <BellOff className="h-3.5 w-3.5" />
            当前无命中告警
          </p>
        )}
      </div>
    </div>
  );
}
