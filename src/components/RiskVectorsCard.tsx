import { motion } from "framer-motion";
import { Layers, TrendingUp, TrendingDown } from "lucide-react";

interface VectorRowProps {
  score: number;
  title: string;
  weight: string;
  volatility: "LOW" | "MED" | "HIGH";
  deviation: number;
  color: "red" | "amber";
}

interface RiskVectorsProps {
  riskVectors: {
    paymentConsistency: number;
    debtRatio: number;
    legalStatus: number;
    directorCredit: number;
  };
}

export default function RiskVectorsCard({ riskVectors }: RiskVectorsProps) {
  return (
    <div
      className="
        w-full max-w-[320px]     /* REDUCED WIDTH */
        h-[380px]               /* REDUCED HEIGHT */
        rounded-[32px]
        bg-gradient-to-br from-[#0b1020] to-[#0a0f1c]
        px-5 py-4
        text-white
        shadow-[0_20px_60px_rgba(15,23,42,0.55)]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-[10px] font-black tracking-widest uppercase text-indigo-300">
            Precision Vectors
          </p>
          <p className="text-[9px] text-slate-400 mt-0.5">
            Model Engine: PV-900-ACTIVE
          </p>
        </div>

        <Layers className="h-4 w-4 text-slate-400" />
      </div>

      {/* Rows */}
      <div className="space-y-3">
        <VectorRow
          score={riskVectors.paymentConsistency}
          title="Payment Consistency"
          weight="35%"
          volatility={riskVectors.paymentConsistency < 30 ? "LOW" : riskVectors.paymentConsistency < 50 ? "MED" : "HIGH"}
          deviation={Math.abs(riskVectors.paymentConsistency - 50) / 10}
          color={riskVectors.paymentConsistency < 30 ? "red" : "amber"}
        />

        <VectorRow
          score={riskVectors.debtRatio}
          title="Debt Ratio"
          weight="25%"
          volatility={riskVectors.debtRatio < 30 ? "LOW" : riskVectors.debtRatio < 50 ? "MED" : "HIGH"}
          deviation={Math.abs(riskVectors.debtRatio - 50) / 10}
          color={riskVectors.debtRatio < 30 ? "red" : "amber"}
        />

        <VectorRow
          score={riskVectors.legalStatus}
          title="Legal Status"
          weight="20%"
          volatility={riskVectors.legalStatus < 30 ? "LOW" : riskVectors.legalStatus < 50 ? "MED" : "HIGH"}
          deviation={Math.abs(riskVectors.legalStatus - 50) / 10}
          color={riskVectors.legalStatus < 50 ? "amber" : "red"}
        />

        <VectorRow
          score={riskVectors.directorCredit}
          title="Director Credit"
          weight="20%"
          volatility={riskVectors.directorCredit < 30 ? "LOW" : riskVectors.directorCredit < 50 ? "MED" : "HIGH"}
          deviation={Math.abs(riskVectors.directorCredit - 50) / 10}
          color={riskVectors.directorCredit < 30 ? "red" : "amber"}
        />
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
        <p className="text-[8px] uppercase tracking-widest text-slate-400">
          Neural Correlation Active
        </p>

        <span className="px-2 py-0.5 rounded-full text-[8px] font-bold bg-indigo-600/20 text-indigo-300">
          96.8% REL
        </span>
      </div>
    </div>
  );
}

/* ---------------- ROW ---------------- */

function VectorRow({
  score,
  title,
  weight,
  volatility,
  deviation,
  color,
}: VectorRowProps) {
  const barColor =
    color === "red"
      ? "from-rose-500 to-rose-400"
      : "from-amber-400 to-amber-300";

  const isPositive = deviation < 3;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2.5">
          <span
            className={`
              w-6 h-6 flex items-center justify-center rounded-md text-[11px] font-black
              ${color === "red"
                ? "bg-rose-500/15 text-rose-400"
                : "bg-amber-400/15 text-amber-300"}
            `}
          >
            {score}
          </span>

          <div>
            <p className="text-[12px] font-bold leading-tight">
              {title}
            </p>
            <p className="text-[9px] text-slate-400">
              WGT: {weight} · VOL:{" "}
              <span
                className={`font-bold ${
                  volatility === "HIGH"
                    ? "text-rose-400"
                    : volatility === "MED"
                    ? "text-amber-300"
                    : "text-emerald-400"
                }`}
              >
                {volatility}
              </span>
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center gap-1 text-[10px]">
            {isPositive ? (
              <TrendingUp className="h-3 w-3 text-emerald-400" />
            ) : (
              <TrendingDown className="h-3 w-3 text-rose-400" />
            )}
            σ {deviation}
          </div>
          <p className="text-[8px] uppercase text-slate-500 tracking-wider">
            Std Dev
          </p>
        </div>
      </div>

      <div className="h-[4px] w-full rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${barColor}`}
        />
      </div>
    </div>
  );
}