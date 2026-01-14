import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Zap, Loader2, Inbox } from "lucide-react";
import KPICards from "../components/dashboard/KPICards";
import TodaysPriority from "../components/dashboard/TodaysPriority";
import PortfolioRiskFocus from "../components/dashboard/PortfolioRiskFocus";
import ActiveFacilities from "../components/dashboard/ActiveFacilities";
import PortfolioActivity from "../components/dashboard/PortfolioActivity";
import SectorIntelligence from "../components/dashboard/SectorIntelligence";

export default function Dashboard() {
  type QueuePriority = "URGENT" | "HIGH" | "AUTO-TRIGGER";

  interface QueueAction {
    id: string;
    title: string;
    loanId: string;
    priority: QueuePriority;
    timeLabel: string;
    badge?: string;
  }

  const initialQueue: QueueAction[] = [
    {
      id: "1",
      title: "Review Drift Anomaly · LN-2024-002",
      loanId: "LN-2024-002",
      priority: "URGENT",
      timeLabel: "4H LEFT",
      badge: "URGENT",
    },
    {
      id: "2",
      title: "Initiate Grace Period · LN-2024-004",
      loanId: "LN-2024-004",
      priority: "AUTO-TRIGGER",
      timeLabel: "NOW",
      badge: "AUTO-TRIGGER",
    },
  ];

  const [queueActions, setQueueActions] = useState<QueueAction[]>(initialQueue);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const [isBatchExecuting, setIsBatchExecuting] = useState(false);
  const [executedCount, setExecutedCount] = useState(0);

  const handleExecute = (id: string) => {
    if (executingId || isBatchExecuting) return;
    setExecutingId(id);
    setTimeout(() => {
      setQueueActions((prev) => prev.filter((a) => a.id !== id));
      setExecutingId(null);
      setExecutedCount((c) => c + 1);
    }, 800);
  };

  const handleBatchExecute = () => {
    if (!queueActions.length || executingId || isBatchExecuting) return;
    setIsBatchExecuting(true);
    setTimeout(() => {
      setExecutedCount((c) => c + queueActions.length);
      setQueueActions([]);
      setIsBatchExecuting(false);
    }, 1000);
  };

  return (
    <>
      <div className="space-y-5">
        <KPICards />
        <TodaysPriority
          onOpenActionQueue={() => setIsQueueOpen(true)}
          pendingCount={queueActions.length}
        />
        <PortfolioRiskFocus />
        
        {/* Bottom Section: Facilities + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] gap-5 items-start">
          <ActiveFacilities />
          <PortfolioActivity />
        </div>

        {/* Keep intelligence card below to avoid impacting new row layout */}
        <SectorIntelligence />
      </div>

      {/* ACTION QUEUE DRAWER */}
      <AnimatePresence>
        {isQueueOpen && (
          <>
            <motion.div
              key="aq-backdrop"
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !executingId && !isBatchExecuting && setIsQueueOpen(false)}
            />
            <motion.aside
              key="aq-drawer"
              className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white border-l border-slate-200 z-50 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
            >
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-widest text-slate-900">
                    Action Queue
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {queueActions.length
                      ? `${queueActions.length} interventions pending`
                      : "Queue clear · portfolio stable"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQueueOpen(false)}
                  className="text-[11px] font-black uppercase text-slate-400 hover:text-slate-700"
                  disabled={executingId !== null || isBatchExecuting}
                >
                  CLOSE
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                <AnimatePresence initial={false}>
                  {queueActions.map((action) => {
                    const isExecuting = executingId === action.id;
                    const badgeClasses =
                      action.priority === "URGENT"
                        ? "bg-rose-100 text-rose-700"
                        : action.priority === "HIGH"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-indigo-100 text-indigo-700";

                    return (
                      <motion.div
                        key={action.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-[11px] font-black">
                              <AlertTriangle size={14} />
                            </div>
                            <div>
                              <p className="text-[12px] font-semibold text-slate-900 leading-snug">
                                {action.title}
                              </p>
                              <p className="text-[10px] text-slate-500 mt-0.5">
                                {action.timeLabel}
                              </p>
                            </div>
                          </div>
                          {action.badge && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide ${badgeClasses}`}
                            >
                              {action.badge}
                            </span>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => handleExecute(action.id)}
                            disabled={isExecuting || isBatchExecuting}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[10px] font-black uppercase flex items-center gap-1.5 disabled:opacity-60"
                          >
                            {isExecuting ? (
                              <Loader2 size={12} className="animate-spin" />
                            ) : (
                              <Zap size={12} />
                            )}
                            Execute
                          </button>
                          <button
                            type="button"
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-black uppercase text-slate-600 hover:bg-slate-50"
                            disabled={isExecuting || isBatchExecuting}
                          >
                            Snooze
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {!queueActions.length && (
                  <div className="mt-6 flex flex-col items-center justify-center text-center text-slate-500">
                    <Inbox size={32} className="mb-2 text-slate-400" />
                    <p className="text-sm font-semibold text-slate-700">
                      Queue Clear
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      All interventions executed. System is running nominally.
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200 px-5 py-3 flex items-center justify-between bg-slate-50">
                <div className="text-[10px] text-slate-500 font-semibold">
                  QUEUE STATUS{" "}
                  <span className="ml-1 font-black text-slate-900">
                    {executedCount} executed
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleBatchExecute}
                  disabled={
                    !queueActions.length || executingId !== null || isBatchExecuting
                  }
                  className="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isBatchExecuting ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : (
                    <Zap size={12} />
                  )}
                  Batch Execute Signals
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}