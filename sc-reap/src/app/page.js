"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertOctagon,
  Anchor,
  BarChart3,
  BellRing,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Database,
  FileText,
  GaugeCircle,
  History,
  GitCompare,
  LayoutDashboard,
  LayoutTemplate,
  Lightbulb,
  MessageSquareText,
  Navigation,
  Settings2,
  ShieldCheck,
  Sigma,
  Ship
} from "lucide-react";
import Header from "@/components/Header";
import RiskForm from "@/components/RiskForm";
import RiskGauge from "@/components/RiskGauge";
import RiskFactorsChart from "@/components/RiskFactorsChart";
import RiskSummary from "@/components/RiskSummary";
import RouteDetails from "@/components/RouteDetails";
import PortList from "@/components/PortList";
import StatCard from "@/components/StatCard";
import RiskHistory from "@/components/RiskHistory";
import ScenarioSimulator from "@/components/ScenarioSimulator";
import AlertRuleEngine from "@/components/AlertRuleEngine";
import TrendAnalysis from "@/components/TrendAnalysis";
import TransportComparison from "@/components/TransportComparison";
import ReportCenter from "@/components/ReportCenter";
import AdminDataConsole from "@/components/AdminDataConsole";
import PortRecommendation from "@/components/PortRecommendation";
import AccessControlCenter from "@/components/AccessControlCenter";
import OperationLogs from "@/components/OperationLogs";
import NotificationCenter from "@/components/NotificationCenter";
import DashboardFactory from "@/components/DashboardFactory";
import AuditVersionSnapshots from "@/components/AuditVersionSnapshots";
import { PORTS, TRANSPORT_MODES } from "@/data/data";
import { computePortCompositeRisk, runRouteAssessment } from "@/lib/risk";
import { evaluateRisk, fetchPorts, fetchRiskHistory, fetchTransportModes } from "@/lib/api";
import { canAccess } from "@/lib/authz";

const FALLBACK_SELECTION = {
  originId: PORTS[0].id,
  destinationId: PORTS[3].id,
  modeId: TRANSPORT_MODES[0].id
};

const FEATURE_ITEMS = [
  { id: "overview", label: "总览", icon: LayoutDashboard, description: "核心统计与状态" },
  { id: "form", label: "风险评估表单", icon: ClipboardList, description: "选择航线并发起评估" },
  { id: "gauge", label: "风险仪表盘", icon: GaugeCircle, description: "查看综合风险评分" },
  { id: "factors", label: "风险因子图表", icon: BarChart3, description: "查看拥堵/气候/政治维度" },
  { id: "summary", label: "评估结论", icon: ShieldCheck, description: "风险等级与建议文本" },
  { id: "route", label: "航线详情", icon: Navigation, description: "起始港口与目的港信息" },
  { id: "ports", label: "港口监测", icon: Anchor, description: "全球主要港口风险快照" },
  { id: "history", label: "评估历史", icon: History, description: "查看最近评估记录" },
  { id: "scenario", label: "情景模拟中心", icon: Sigma, description: "模拟危机事件压力测试" },
  { id: "rules", label: "预警规则引擎", icon: BellRing, description: "自定义告警触发条件" },
  { id: "trend", label: "趋势分析", icon: BarChart3, description: "历史风险曲线与回溯" },
  { id: "comparison", label: "运输方案对比", icon: GaugeCircle, description: "多运输方式决策评分" },
  { id: "report", label: "报告中心", icon: FileText, description: "导出TXT与CSV报告" },
  { id: "admin", label: "数据管理后台", icon: Settings2, description: "维护港口基础数据" },
  { id: "recommendation", label: "港口推荐", icon: Lightbulb, description: "自动推荐替代目的港" },
  { id: "access", label: "角色权限", icon: ShieldCheck, description: "角色切换与权限查看" },
  { id: "logs", label: "操作日志", icon: History, description: "系统关键操作记录" },
  { id: "notification", label: "通知中心", icon: MessageSquareText, description: "订阅、模板、已读未读、抑制策略" },
  { id: "dashboard-factory", label: "看板工厂", icon: LayoutTemplate, description: "配置卡片、拖拽排序、保存布局" },
  { id: "audit", label: "审计快照", icon: GitCompare, description: "规则/数据/报告版本对比" }
];

export default function Home() {
  const [ports, setPorts] = useState(PORTS);
  const [modes, setModes] = useState(TRANSPORT_MODES);
  const [selection, setSelection] = useState(FALLBACK_SELECTION);
  const [result, setResult] = useState(() => runRouteAssessment(FALLBACK_SELECTION));
  const [history, setHistory] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState("loading");
  const [activeFeature, setActiveFeature] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [rules, setRules] = useState([]);
  const [scenarioResult, setScenarioResult] = useState(null);
  const [role, setRole] = useState("admin");
  const [logs, setLogs] = useState([]);

  const addLog = (action, detail) => {
    setLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        action,
        detail,
        time: new Date().toLocaleString("zh-CN")
      },
      ...prev
    ]);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [remotePorts, remoteModes, remoteHistory] = await Promise.all([
          fetchPorts(),
          fetchTransportModes(),
          fetchRiskHistory(6)
        ]);

        const safePorts = remotePorts.length > 0 ? remotePorts : PORTS;
        const safeModes = remoteModes.length > 0 ? remoteModes : TRANSPORT_MODES;
        const nextSelection = {
          originId: safePorts[0].id,
          destinationId: safePorts[Math.min(3, safePorts.length - 1)].id,
          modeId: safeModes[0].id
        };

        setPorts(safePorts);
        setModes(safeModes);
        setSelection(nextSelection);
        setResult(runRouteAssessment({ ...nextSelection, ports: safePorts, modes: safeModes }));
        setHistory(remoteHistory);
        setApiStatus("connected");
      } catch (_error) {
        setApiStatus("fallback");
      }
    };

    bootstrap();
  }, []);

  const portScores = useMemo(
    () =>
      ports.map((port) => ({
        ...port,
        score: computePortCompositeRisk(port)
      })),
    [ports]
  );

  const topPort = useMemo(
    () => portScores.reduce((max, port) => (port.score > max.score ? port : max), portScores[0]),
    [portScores]
  );

  const averageScore = useMemo(
    () =>
      portScores.length === 0
        ? 0
        : Math.round(portScores.reduce((sum, port) => sum + port.score, 0) / portScores.length),
    [portScores]
  );

  const portsById = useMemo(
    () => Object.fromEntries(ports.map((port) => [port.id, port])),
    [ports]
  );
  const modesById = useMemo(
    () => Object.fromEntries(modes.map((mode) => [mode.id, mode])),
    [modes]
  );
  const activeFeatureMeta =
    FEATURE_ITEMS.find((item) => item.id === activeFeature) ?? FEATURE_ITEMS[0];
  const accessCounts = useMemo(() => {
    const allowed = FEATURE_ITEMS.filter((item) => canAccess(role, item.id)).length;
    return { allowed, denied: FEATURE_ITEMS.length - allowed };
  }, [role]);

  const handleEvaluate = async (values) => {
    setSelection(values);
    setSubmitting(true);
    // 评估动作要保留一条操作轨迹，后续做课程答辩时可直接演示“可追溯”。
    addLog("发起风险评估", `origin=${values.originId}, destination=${values.destinationId}, mode=${values.modeId}`);
    try {
      const remoteResult = await evaluateRisk(values);
      setResult(remoteResult);
      const recent = await fetchRiskHistory(6);
      setHistory(recent);
      setApiStatus("connected");
    } catch (_error) {
      setResult(runRouteAssessment({ ...values, ports, modes }));
      setApiStatus("fallback");
    } finally {
      setSubmitting(false);
    }
  };

  const handleApplyPorts = (nextPorts) => {
    if (!Array.isArray(nextPorts) || nextPorts.length < 2) return;
    setPorts(nextPorts);
    const originId = nextPorts.some((item) => item.id === selection.originId)
      ? selection.originId
      : nextPorts[0].id;
    const destinationId = nextPorts.some((item) => item.id === selection.destinationId)
      ? selection.destinationId
      : nextPorts[Math.min(1, nextPorts.length - 1)].id;
    const nextSelection = { ...selection, originId, destinationId };
    setSelection(nextSelection);
    setResult(runRouteAssessment({ ...nextSelection, ports: nextPorts, modes }));
    addLog("应用数据后台变更", `港口数量更新为 ${nextPorts.length}`);
  };

  const renderFeature = () => {
    if (!canAccess(role, activeFeature)) {
      // 这里不直接隐藏功能，保留“可见但受限”的提示更符合教学系统场景。
      return (
        <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-6 text-sm text-amber-100">
          当前角色无权访问“{activeFeatureMeta.label}”。请切换为更高权限角色（如管理员或分析员）后重试。
        </div>
      );
    }

    if (activeFeature === "overview") {
      return (
        <div className="space-y-6">
          <div className={`rounded-2xl border ${result.level.border} ${result.level.bg} px-6 py-4`}>
            <div className="flex flex-col gap-2 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase text-slate-400">风险警报系统</p>
                <p className={`text-base font-semibold ${result.level.text}`}>当前风险等级：{result.level.label}</p>
              </div>
              <p className="text-xs text-slate-400">评分公式：(起始港风险 + 目的港风险) / 2 × 运输权重</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <StatCard title="监测港口数量" value={`${ports.length} 个`} subtitle="覆盖全球主要枢纽" icon={Database} />
            <StatCard
              title="最高风险港口"
              value={topPort?.name ?? "--"}
              subtitle={`综合风险 ${topPort?.score ?? "--"}`}
              icon={AlertOctagon}
            />
            <StatCard title="平均风险指数" value={`${averageScore} 分`} subtitle="基于全量港口" icon={Ship} />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-400">
            后端连接状态：{apiStatus === "connected" ? "已连接 API/数据库" : apiStatus === "fallback" ? "使用本地回退数据" : "连接中"}
          </div>
        </div>
      );
    }

    if (activeFeature === "form") {
      return (
        <RiskForm
          ports={ports}
          modes={modes}
          onEvaluate={handleEvaluate}
          defaultValues={selection}
          submitting={submitting}
        />
      );
    }
    if (activeFeature === "gauge") return <RiskGauge score={result.score} level={result.level} />;
    if (activeFeature === "factors") return <RiskFactorsChart factors={result.factors} />;
    if (activeFeature === "summary") return <RiskSummary result={result} />;
    if (activeFeature === "route") return <RouteDetails result={result} />;
    if (activeFeature === "ports") return <PortList ports={portScores} />;
    if (activeFeature === "history") {
      return <RiskHistory history={history} portsById={portsById} modesById={modesById} />;
    }
    if (activeFeature === "scenario") {
      return (
        <ScenarioSimulator
          selection={selection}
          ports={ports}
          modes={modes}
          onScenarioChange={setScenarioResult}
        />
      );
    }
    if (activeFeature === "rules") {
      return <AlertRuleEngine result={result} onAlertsChange={setAlerts} onRulesChange={setRules} />;
    }
    if (activeFeature === "trend") {
      return <TrendAnalysis history={history} currentScore={result.score} />;
    }
    if (activeFeature === "comparison") {
      return <TransportComparison selection={selection} ports={ports} modes={modes} />;
    }
    if (activeFeature === "report") {
      return (
        <ReportCenter
          result={result}
          selection={selection}
          portsById={portsById}
          modesById={modesById}
          history={history}
          alerts={alerts}
          scenarioResult={scenarioResult}
        />
      );
    }
    if (activeFeature === "admin") {
      return <AdminDataConsole ports={ports} onApplyPorts={handleApplyPorts} />;
    }
    if (activeFeature === "recommendation") {
      return <PortRecommendation ports={ports} selection={selection} />;
    }
    if (activeFeature === "access") {
      return (
        <AccessControlCenter
          role={role}
          setRole={(nextRole) => {
            setRole(nextRole);
            addLog("切换角色", `当前角色已切换为 ${nextRole}`);
          }}
          counts={accessCounts}
        />
      );
    }
    if (activeFeature === "logs") {
      return <OperationLogs logs={logs} />;
    }
    if (activeFeature === "notification") {
      return <NotificationCenter alerts={alerts} onLog={addLog} />;
    }
    if (activeFeature === "dashboard-factory") {
      return <DashboardFactory result={result} history={history} onLog={addLog} />;
    }
    return (
      <AuditVersionSnapshots
        rules={rules}
        ports={ports}
        result={result}
        selection={selection}
        portsById={portsById}
        modesById={modesById}
        alerts={alerts}
        scenarioResult={scenarioResult}
        onLog={addLog}
      />
    );
  };

  return (
    <div className="min-h-screen bg-navy-900 text-slate-100">
      <div className="grid-bg min-h-screen px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6">
          <Header />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <aside className={sidebarCollapsed ? "lg:col-span-1" : "lg:col-span-3"}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg">
                <div className="mb-3 flex items-center justify-between px-2">
                  {!sidebarCollapsed ? <p className="text-xs uppercase text-slate-400">功能导航</p> : <span />}
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed((prev) => !prev)}
                    className="rounded-lg border border-white/10 bg-navy-800/60 p-1.5 text-slate-300 transition hover:border-sky-400/40 hover:text-sky-200"
                    title={sidebarCollapsed ? "展开侧边栏" : "折叠侧边栏"}
                    aria-label={sidebarCollapsed ? "展开侧边栏" : "折叠侧边栏"}
                  >
                    {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  </button>
                </div>
                <div className="space-y-2">
                  {FEATURE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.id === activeFeature;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveFeature(item.id);
                          addLog("切换功能", `进入 ${item.label}`);
                        }}
                        className={`relative w-full overflow-hidden rounded-xl border px-3 py-3 text-left transition-all duration-200 ${
                          isActive
                            ? "border-sky-400/50 bg-sky-500/10 shadow-glow"
                            : "border-white/10 bg-navy-800/40 hover:border-sky-400/30 hover:bg-navy-800/70"
                        }`}
                      >
                        <span
                          className={`absolute inset-y-2 left-1 w-1 rounded-full bg-sky-300 transition-opacity ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <div
                          className={`flex ${sidebarCollapsed ? "items-center justify-center" : "items-start gap-3"}`}
                        >
                          <div
                            className={`mt-0.5 rounded-lg p-1.5 ${
                              isActive ? "bg-sky-500/20 text-sky-300" : "bg-white/10 text-slate-300"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          {!sidebarCollapsed ? (
                            <div>
                              <p className={`text-sm font-medium ${isActive ? "text-sky-200" : "text-slate-100"}`}>
                                {item.label}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                            </div>
                          ) : null}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            <main className={sidebarCollapsed ? "lg:col-span-11" : "lg:col-span-9"}>
              <div className="mb-4 flex items-end justify-between gap-3">
                <p className="text-xs uppercase text-slate-400">当前功能</p>
                <div className="flex items-center gap-3">
                  {activeFeature !== "overview" ? (
                    <button
                      type="button"
                      onClick={() => setActiveFeature("overview")}
                      className="rounded-lg border border-sky-400/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-500/20"
                    >
                      返回总览
                    </button>
                  ) : null}
                </div>
              </div>
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-white">{activeFeatureMeta.label}</h2>
                <p className="text-sm text-slate-400">{activeFeatureMeta.description}</p>
              </div>
              {renderFeature()}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
