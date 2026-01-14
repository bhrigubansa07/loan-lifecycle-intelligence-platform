import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Radar,
  Activity,
  Filter,
  Waves,
  Cpu,
  Database,
  Globe,
  AlertCircle,
  Fingerprint,
  Zap,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Eye,
} from "lucide-react";
import InsightTooltip from "../components/ui/InsightTooltip";

/* ================= TYPES ================= */

type Severity = "Critical" | "Elevated" | "Watch";

interface Loan {
  id: string;
  borrowerName: string;
  sensitivities: Record<string, "Low" | "Medium" | "High">;
  sensitivitySummary: string;
}

interface TimelineEntry {
  time: string;
  loan: Loan;
  signature: string;
  explanation: string;
  severity: Severity;
  confidence: string;
  impact: string;
  coi: string;
  trend: number[];
}

/* ================= MOCK DATA ================= */

const loans: Loan[] = [
  {
    id: "LN-2024-001",
    borrowerName: "Acme Corp Logistics",
    sensitivities: { restructure: "High" },
    sensitivitySummary:
      "Portfolio health is robust; highly sensitive to macro income shifts but resistant to minor payment delays.",
  },
  {
    id: "LN-2024-002",
    borrowerName: "Horizon Real Estate",
    sensitivities: { reminder: "High" },
    sensitivitySummary:
      "Critical sensitivity to payment timing. Automated reminders projected to improve recovery.",
  },
  {
    id: "LN-2024-003",
    borrowerName: "Stellar Manufacturing",
    sensitivities: { miss: "High" },
    sensitivitySummary:
      "Extreme acceleration across vectors. Immediate restructuring recommended.",
  },
];

const timelineEntries: TimelineEntry[] = [
  {
    time: "12m ago",
    loan: loans[2],
    signature: "Kinetic Acceleration",
    explanation:
      "Deterioration rate increased by 14% for 3 consecutive cycles. Signature matches typical pre-default acceleration in manufacturing sectors.",
    severity: "Critical",
    confidence: "94.2%",
    impact: "$42,500",
    coi: "+$420/day",
    trend: [20, 32, 45, 58, 72, 85, 94],
  },
  {
    time: "4h ago",
    loan: loans[1],
    signature: "Impulse Fracture",
    explanation:
      "Sudden 17-point health drop observed. Pattern indicates uncharacteristic volatility from external liquidity shocks.",
    severity: "Elevated",
    confidence: "88.1%",
    impact: "$110,200",
    coi: "+$180/day",
    trend: [72, 70, 66, 61, 54, 43, 38],
  },
  {
    time: "1d ago",
    loan: loans[0],
    signature: "Structural Drift",
    explanation:
      "Sustained low-volatility deterioration across core risk vectors. Early-stage drift detected.",
    severity: "Watch",
    confidence: "91.5%",
    impact: "$12,200",
    coi: "+$15/day",
    trend: [96, 95, 94, 93, 92, 90, 88],
  },
];

/* ================= COMPONENT ================= */

export default function AlertsView() {
  const navigate = useNavigate();

  const [isLiveStreaming, setIsLiveStreaming] = useState(false);

  /* ---------- KPI jitter state ---------- */
  const baseKpis = useMemo(
    () => ({
      snr: 18.4,
      latency: 142,
      volatility: 0.42,
    }),
    []
  );
  const [snr, setSnr] = useState(baseKpis.snr);
  const [latency, setLatency] = useState(baseKpis.latency);
  const [volatility, setVolatility] = useState(baseKpis.volatility);

  /* ---------- Live log stream ---------- */
  type LogLevel = "info" | "success" | "warn" | "alert";
  interface LiveLog {
    id: number;
    level: LogLevel;
    message: string;
  }
  const [logs, setLogs] = useState<LiveLog[]>([]);

  /* ---------- Intervals ---------- */
  useEffect(() => {
    let kpiTimer: ReturnType<typeof setInterval> | null = null;
    let logTimer: ReturnType<typeof setInterval> | null = null;

    if (isLiveStreaming) {
      kpiTimer = setInterval(() => {
        setSnr((prev) => parseFloat((prev + (Math.random() * 0.3 - 0.15)).toFixed(1)));
        setLatency((prev) =>
          Math.max(
            130,
            Math.min(160, Math.round(prev + (Math.random() * 6 - 3)))
          )
        );
        setVolatility((prev) =>
          parseFloat((prev + (Math.random() * 0.04 - 0.02)).toFixed(3))
        );
      }, 1200);

      logTimer = setInterval(() => {
        setLogs((prev) => {
          const newLog: LiveLog = {
            id: Date.now(),
            level: (["info", "success", "warn", "alert"] as LogLevel[])[
              Math.floor(Math.random() * 4)
            ],
            message: [
              "Ingesting payment delta",
              "Signature drift scan",
              "Volatility micro-check",
              "Neural validation pass",
              "Detecting anomaly vectors",
              "Applying behavioral prior",
              "Clustering kinetic traces",
            ][Math.floor(Math.random() * 7)],
          };
          const next = [...prev, newLog];
          return next.slice(-15);
        });
      }, 1100);
    } else {
      setSnr(baseKpis.snr);
      setLatency(baseKpis.latency);
      setVolatility(baseKpis.volatility);
    }

    return () => {
      if (kpiTimer) clearInterval(kpiTimer);
      if (logTimer) clearInterval(logTimer);
    };
  }, [isLiveStreaming, baseKpis]);

  const interventionQueue = loans.filter((l) =>
    Object.values(l.sensitivities).includes("High")
  );

  return (
    <AnimatePresence>
      <motion.div
        className="max-w-[1600px] mx-auto pb-24 space-y-14"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {/* ================= HEADER ================= */}
        <div className="space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3">
                <motion.div
                  animate={
                    isLiveStreaming
                      ? { rotate: 360 }
                      : { scale: [1, 1.05, 1] }
                  }
                  transition={
                    isLiveStreaming
                      ? { duration: 8, repeat: Infinity, ease: "linear" }
                      : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <Radar size={22} className="text-slate-700" />
                </motion.div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-slate-50">
                  Signal Command
                </h1>
              </div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1">
                Autonomous Monitoring • Engine v2.4-Pulse
              </p>
              {isLiveStreaming && (
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Neural Link Active
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button className="px-5 py-2.5 rounded-2xl border border-slate-200 text-[10px] font-black uppercase flex items-center gap-2">
                <Filter size={14} /> Filter Logic
              </button>
              <button
                onClick={() => setIsLiveStreaming((v) => !v)}
                className={`px-5 py-2.5 rounded-2xl text-white text-[10px] font-black uppercase flex items-center gap-2 transition ${
                  isLiveStreaming ? "bg-rose-600 shadow-rose-200" : "bg-blue-600"
                }`}
              >
                <Activity size={14} className={isLiveStreaming ? "animate-pulse" : ""} />{" "}
                {isLiveStreaming ? "Stop Simulation" : "Live Stream"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {[
              {
                label: "Signal-to-Noise",
                value: `${snr.toFixed(1)}:1`,
                sub: "High Clarity",
                icon: Waves,
              },
              {
                label: "Detection Latency",
                value: `${latency}ms`,
                sub: "Ultra-Low",
                icon: Cpu,
              },
              {
                label: "Drift Persistence",
                value: "High",
                sub: "Sector-Wide",
                icon: Database,
              },
              {
                label: "Global Volatility",
                value: `${volatility.toFixed(2)}%`,
                sub: "Nominal",
                icon: Globe,
              },
            ].map((m) => {
              const metricTooltips: Record<string, string> = {
                "Signal-to-Noise":
                  "Ratio of actionable intelligence to background noise across all monitored facilities.",
                "Detection Latency":
                  "Average time between anomaly detection at the edge and surfacing a signal in this console.",
                "Drift Persistence":
                  "Measures how consistently behavioral drift persists across the sector over time.",
                "Global Volatility":
                  "Aggregate volatility index versus the current fiscal baseline for this portfolio.",
              };

              return (
                <div
                  key={m.label}
                  className="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between relative group"
                >
                  {isLiveStreaming && (
                    <motion.div
                      className="absolute left-0 right-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  <div>
                    <InsightTooltip content={metricTooltips[m.label]}>
                      <div className="inline-flex items-center gap-1 cursor-help">
                        <p className="text-[9px] uppercase tracking-widest font-black text-slate-400">
                          {m.label}
                        </p>
                      </div>
                    </InsightTooltip>
                    <p className="text-xl font-black text-slate-900 font-mono tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[10px] font-bold text-slate-600 uppercase">
                      {m.sub}
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50">
                    <m.icon size={18} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-12 gap-10">
          {/* ===== LEFT (DRIFT MATRIX + LEAD TIME MERGED) ===== */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden">
              <div className="p-6 space-y-6">
                <h3 className="text-[11px] uppercase tracking-widest font-black text-slate-700">
                  Drift Matrix
                </h3>

                {[
                  { label: "Kinetic Acceleration", value: 14, color: "bg-rose-500" },
                  { label: "Structural Acceleration", value: 28, color: "bg-amber-500" },
                  { label: "Impulse Acceleration", value: 3, color: "bg-indigo-500" },
                ].map((d) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-[10px] font-bold uppercase text-slate-500 mb-2">
                      <span>{d.label}</span>
                      <span>{d.value}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`${d.color} h-full`}
                        style={{ width: `${Math.min(d.value * 3, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 p-6 text-white">
                <p className="text-[9px] uppercase tracking-widest text-slate-400">
                  Analysis Lead Time
                </p>
                <p className="text-3xl font-black mt-1">14.2d</p>
                <p className="text-[11px] italic text-slate-400 mt-2">
                  Predictive behavioral lead vs standard metrics.
                </p>
              </div>
            </div>

            {/* Neural Log Feed - Google AI Style */}
            <div className="bg-slate-900 rounded-[32px] border border-slate-800 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-300">{" >"}</span>
                    <h3 className="text-[11px] uppercase tracking-widest font-black text-white">
                      Neural Log Feed
                    </h3>
                  </div>
                  {isLiveStreaming && (
                    <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[9px] font-bold text-emerald-400 uppercase">Active</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 max-h-[280px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
                  {isLiveStreaming && logs.length > 0 ? (
                    logs.slice().reverse().map((log) => {
                      const timestamp = new Date(log.id);
                      const timeStr = timestamp.toLocaleTimeString("en-US", {
                        hour12: false,
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      });
                      
                      const prefix = 
                        log.level === "alert" ? "ALERT" :
                        log.level === "warn" ? "SCAN" :
                        log.level === "success" ? "CORE" :
                        "CORE";
                      
                      const message = 
                        log.level === "alert" ? `Volatility delta exceeded nominal range` :
                        log.level === "warn" ? `Potential kinetic drift on LN-2024-002` :
                        log.level === "success" ? `Ingesting sector variance data...` :
                        `Ingesting sector variance data...`;

                      return (
                        <motion.div
                          key={log.id}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-[10px] font-mono text-slate-300 leading-relaxed"
                        >
                          <span className="text-slate-500">[{timeStr}]</span>{" "}
                          <span className={`font-bold ${
                            log.level === "alert" ? "text-rose-400" :
                            log.level === "warn" ? "text-amber-400" :
                            log.level === "success" ? "text-emerald-400" :
                            "text-slate-300"
                          }`}>
                            {prefix}:
                          </span>{" "}
                          <span className="text-slate-300">{message}</span>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="text-[10px] font-mono text-slate-500 italic">
                      System idle. Activate Live Stream to begin monitoring.
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center text-[9px] font-mono text-slate-500">
                  <span>ENGINE CORE: PV-900</span>
                  <span>FRAMES: {logs.length}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-[28px] border border-slate-200">
              <h4 className="text-[10px] uppercase font-black text-slate-600 flex items-center gap-2">
                <AlertCircle size={14} /> System Note
              </h4>
              <p className="text-[11px] mt-2 text-slate-600">
                Logistics sector exhibiting high kinetic clustering.
              </p>
            </div>
          </div>

          {/* ===== CENTER TIMELINE ===== */}
          <div className="col-span-12 lg:col-span-6 relative">
            {/* Intelligence Stream Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-[11px] uppercase tracking-widest font-black text-slate-700">
                  Intelligence Stream
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[9px] font-bold text-indigo-700 uppercase">
                  Adaptive
                </span>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                Signal Count: {timelineEntries.length}
              </span>
            </div>

            <div className="absolute left-[88px] top-[60px] bottom-0 w-px bg-slate-200" />

            <div className="space-y-10 mt-4">
              {timelineEntries.map((e, idx) => (
                <div key={e.loan.id} className="flex group">
                  <div className="w-[70px] text-right pr-6 text-[10px] font-bold text-slate-400">
                    {e.time}
                  </div>

                  <div className="w-4 flex justify-center pt-2">
                    <motion.div
                      className="w-2.5 h-2.5 rounded-full border border-slate-300 bg-white"
                      animate={
                        isLiveStreaming && idx === 0
                          ? { scale: [1, 1.15, 1], boxShadow: ["0 0 0 rgba(244,63,94,0.0)", "0 0 0 6px rgba(244,63,94,0.12)", "0 0 0 rgba(244,63,94,0.0)"] }
                          : {}
                      }
                      transition={{ duration: 1.5, repeat: isLiveStreaming && idx === 0 ? Infinity : 0, ease: "easeInOut" }}
                    />
                  </div>

                  <div className="ml-6 flex-1 bg-white p-7 rounded-[32px] border border-slate-200">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-black text-slate-900">
                          {e.loan.borrowerName}
                        </h3>
                        <div className="flex items-center gap-2 text-[10px] uppercase font-black text-slate-600">
                          <Fingerprint size={12} className="text-slate-500" /> {e.signature}
                        </div>
                        {isLiveStreaming && idx === 0 && (
                          <div className="flex items-center gap-2 text-[10px] font-black text-rose-500 mt-1">
                            <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
                            Intercept Active
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-black text-slate-900">{e.impact}</p>
                        <p className="text-[9px] uppercase text-slate-500">
                          Est. Loss Delta
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 mt-5">
                      <div className="flex items-end gap-1 h-12">
                        {e.trend.map((h, i) => (
                          <div
                            key={i}
                            className="w-2 rounded-t bg-rose-300 group-hover:bg-rose-600 transition-colors duration-200"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>

                      <div className="bg-slate-50 p-4 rounded-xl text-[12px] italic text-slate-700">
                        {e.explanation}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                      <div className="flex gap-6 text-[10px] font-bold uppercase text-slate-600">
                        <span>
                          Certainty{" "}
                          <strong className="text-slate-900">{e.confidence}</strong>
                        </span>
                        <span className="text-rose-500">
                          COI {e.coi}
                        </span>
                      </div>

                      <button
                        onClick={() =>
                          navigate(`/company/${e.loan.id}`)
                        }
                        className="px-4 py-1.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase flex items-center gap-1"
                      >
                        Analyze <ArrowUpRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-12 py-6 text-[10px] uppercase tracking-widest font-black text-slate-400 border border-dashed rounded-[32px]">
              Access Historical Signal Archive <Clock size={14} />
            </button>
          </div>

          {/* ===== RIGHT QUEUE ===== */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            {/* Intervention Queue Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Eye size={14} className="text-slate-600" />
                <h2 className="text-[11px] uppercase tracking-widest font-black text-slate-700">
                  Intervention Queue
                </h2>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                Signal Count: {interventionQueue.length}
              </span>
            </div>

            {interventionQueue.map((l) => (
              <div
                key={l.id}
                className="bg-white p-6 rounded-[28px] border border-slate-200 border-l-4 border-rose-500"
              >
                <div className="flex justify-between mb-4">
                  <h3 className="font-black">{l.borrowerName}</h3>
                  <Zap size={16} className="text-rose-500" />
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-[11px] italic text-slate-700">
                  {l.sensitivitySummary}
                </div>
                <div className="mt-4 flex justify-between text-[10px] font-bold uppercase text-slate-600">
                  <span>ROI Probability</span>
                  <span className="text-emerald-600">92%</span>
                </div>
              </div>
            ))}

            <div className="bg-slate-900 p-7 rounded-[32px] text-white">
              <h4 className="text-[10px] uppercase font-black text-slate-400 flex items-center gap-2">
                <Radar size={14} /> Sector Intelligence
              </h4>
              <p className="text-sm font-bold mt-3">
                Retail logistics shows 4.2% recovery delta when acted within 48h.
              </p>
              <button className="mt-4 text-[10px] uppercase font-black tracking-widest text-slate-300 flex items-center gap-2">
                Full Briefing <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}