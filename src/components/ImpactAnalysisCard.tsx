import { motion } from "framer-motion";

interface Props {
  activeCount: number;
  impact?: {
    recoveryDelta: number;
    projectedLossAvoidance: number;
    certainty: number;
  };
}

export default function ImpactAnalysisCard({
  activeCount,
  impact,
}: Props) {
  const recoveryDelta = impact?.recoveryDelta ?? 5;
  const projectedLossAvoidance = impact?.projectedLossAvoidance ?? 12400;
  const certainty = impact?.certainty ?? 92.4;
  return (
    <motion.div
      className="
        w-full
        h-[520px]
        rounded-[42px]
        bg-gradient-to-b from-slate-900 to-slate-950
        px-8 py-7
        text-white
        shadow-[0_30px_80px_rgba(15,23,42,0.55)]
        flex flex-col
      "
      animate={{ scale: activeCount ? 1 : 0.985 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-5">
        <div>
          <p className="text-[11px] font-black tracking-widest uppercase text-indigo-400">
            Impact Analysis
          </p>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Engine: RA-90-V2-STABLE
          </p>
        </div>

        <span className="text-[9px] font-bold px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
          STABLE
        </span>
      </div>

      {/* Strategy Card */}
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5 mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[10px] uppercase tracking-widest text-indigo-300 font-black">
            Recommended Strategy
          </p>

          <span className="text-[9px] px-2 py-0.5 rounded-full bg-indigo-600/30 text-indigo-300 font-bold">
            IMMEDIATE
          </span>
        </div>

        <p className="text-[16px] font-bold leading-snug">
          Pre-emptive Rate Adjustment <br /> & Tenure Extension
        </p>

        <p className="text-[10px] text-slate-400 mt-3 flex items-center gap-1">
          ⏱ 72H IMPLEMENTATION WINDOW
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <Metric
          label="Risk Recovery Delta"
          value={`${recoveryDelta >= 0 ? "+" : ""}${recoveryDelta + activeCount * 2}%`}
          color="indigo"
        />

        <Metric
          label="Projected Loss Avoidance"
          value={`$${((projectedLossAvoidance + activeCount * 1800) / 1000).toFixed(1)}K`}
          color="green"
        />
      </div>

      {/* Model Stats */}
      <div className="space-y-3 mb-auto">
        <Stat
          label="Model Certainty"
          value={`${certainty.toFixed(1)}%`}
          bar
          barValue={certainty}
        />
        <Stat label="Implementation Difficulty" value="MODERATE–LOW" />
        <Stat label="Secondary Recovery Persistence" value="+14%" positive />
      </div>

      {/* CTA */}
      <button
        className="
          mt-6
          w-full
          rounded-2xl
          bg-gradient-to-r from-indigo-600 to-indigo-500
          py-3.5
          text-[11px]
          font-black
          tracking-[0.25em]
          uppercase
          shadow-[0_10px_40px_rgba(99,102,241,0.45)]
        "
      >
        Deploy Optimized Plan
      </button>
    </motion.div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Metric({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: "indigo" | "green";
}) {
  return (
    <div>
      <p className="text-[9px] uppercase text-slate-400 mb-1">{label}</p>
      <p
        className={`text-3xl font-black ${
          color === "green" ? "text-emerald-400" : "text-indigo-400"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function Stat({
  label,
  value,
  bar,
  positive,
  barValue,
}: {
  label: string;
  value: string;
  bar?: boolean;
  positive?: boolean;
  barValue?: number;
}) {
  return (
    <div>
      <div className="flex justify-between text-[9px] text-slate-400 mb-1">
        <span>{label}</span>
        <span className={positive ? "text-emerald-400 font-bold" : "text-white"}>
          {value}
        </span>
      </div>

      {bar && (
        <div className="h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full"
            style={{ width: `${barValue ?? 92.4}%` }}
          />
        </div>
      )}
    </div>
  );
}