import { motion } from "framer-motion";

export type ScenarioKey =
  | "miss"
  | "delay"
  | "income"
  | "restructure"
  | "reminder";

interface Props {
  state: Record<ScenarioKey, boolean>;
  onToggle: (key: ScenarioKey) => void;
}

/* ---------- Compact Google-AI Pills ---------- */
const PILL_BASE =
  "px-2 py-[1.5px] rounded-full text-[7px] font-bold tracking-wide";

const PILL = {
  high: `${PILL_BASE} bg-rose-100 text-rose-700`,
  medium: `${PILL_BASE} bg-amber-100 text-amber-700`,
  low: `${PILL_BASE} bg-slate-100 text-slate-600`,
};

/* ---------- Glow styles ---------- */
const GLOW = {
  high: "0 0 10px rgba(244,63,94,0.45)",
  medium: "0 0 10px rgba(245,158,11,0.45)",
  low: "0 0 8px rgba(100,116,139,0.35)",
};

export default function DecisionSimulationCard({ state, onToggle }: Props) {
  return (
    <div
      className="
        w-full max-w-[620px]
        h-[520px]
        rounded-[42px]
        bg-white
        px-8 py-6
        border border-slate-200
        shadow-[0_30px_80px_rgba(15,23,42,0.08)]
        flex flex-col
      "
    >
      {/* ===== HEADER ===== */}
      <div className="flex justify-between mb-4">
        <div>
          <p className="text-[11px] font-black tracking-widest uppercase text-slate-900">
            Decision Simulations
          </p>
          <p className="mt-0.5 text-[10px] text-slate-500 max-w-[260px] leading-tight">
            Simulate divergence between baseline and projected risk under modified behaviors.
          </p>
        </div>

        <div className="text-right">
          <p className="text-[9px] font-bold uppercase text-slate-500">
            Sensitivity Map
          </p>
          <p className="text-[8px] text-slate-400">
            Impact Projection Engine
          </p>
        </div>
      </div>

      {/* ===== ROWS ===== */}
      <div className="flex-1">
        <Row
          title="Miss Next EMI"
          desc="Simulate missed payment cycle"
          pill="HIGH IMPACT"
          pillClass={PILL.high}
          glow={GLOW.high}
          active={state.miss}
          onClick={() => onToggle("miss")}
        />

        <Row
          title="15-Day Delay"
          desc="Predict late fee impact"
          pill="MEDIUM IMPACT"
          pillClass={PILL.medium}
          glow={GLOW.medium}
          active={state.delay}
          onClick={() => onToggle("delay")}
        />

        <Row
          title="Income Stress"
          desc="Simulate 20% revenue drop"
          pill="HIGH IMPACT"
          pillClass={PILL.high}
          glow={GLOW.high}
          active={state.income}
          onClick={() => onToggle("income")}
        />

        <Row
          title="Restructure EMI"
          desc="Extend tenure, lower load"
          pill="LOW IMPACT"
          pillClass={PILL.low}
          glow={GLOW.low}
          active={state.restructure}
          onClick={() => onToggle("restructure")}
        />

        <Row
          title="Send Reminder Today"
          desc="Positive intervention"
          pill="LOW IMPACT"
          pillClass={PILL.low}
          glow={GLOW.low}
          active={state.reminder}
          onClick={() => onToggle("reminder")}
        />
      </div>

      {/* ===== FOOTER ===== */}
      <p className="mt-2 text-[9px] italic text-slate-400 leading-tight">
        “Sensitivity Map indicates which interventions are projected to have the highest statistical impact.”
      </p>

      <div className="mt-2 pt-2 border-t border-slate-100">
        <p className="text-[9px] font-black uppercase tracking-widest text-indigo-500">
          Sensitivity Intelligence
        </p>
        <p className="text-[9px] italic leading-tight text-slate-500 mt-0.5">
          “Portfolio health is robust; highly sensitive to macro income shifts but resistant to minor payment delays.”
        </p>
      </div>
    </div>
  );
}

/* ===== ROW ===== */
function Row({
  title,
  desc,
  pill,
  pillClass,
  glow,
  active,
  onClick,
}: any) {
  return (
    <div className="flex justify-between items-center mb-3.5">
      <div className="pr-3">
        <div className="flex items-center gap-2">
          <p className="text-[13px] font-bold text-slate-900">{title}</p>

          {/* Animated pill */}
          <motion.span
            animate={{
              boxShadow: active ? glow : "0 0 0 rgba(0,0,0,0)",
              scale: active ? 1.05 : 1,
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={pillClass}
          >
            {pill}
          </motion.span>
        </div>

        <p className="text-[10px] text-slate-500 leading-tight mt-0.5">
          {desc}
        </p>
      </div>

      {/* Toggle */}
      <motion.button
        onClick={onClick}
        animate={{
          backgroundColor: active ? "#4f46e5" : "#e5e7eb",
        }}
        transition={{ duration: 0.2 }}
        className="relative w-11 h-6 rounded-full flex items-center px-[2px]"
        
      >
        <motion.span
          animate={{ x: active ? 21 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-5 h-5 bg-white rounded-full shadow-md"
        />
      </motion.button>
    </div>
  );
}