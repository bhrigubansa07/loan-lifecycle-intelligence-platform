import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

interface Props {
  healthIndex: number;
  exposure: number;
  monthlyEmi: number;
  remainingMonths: number;
  repaidPercent: number;
  driftSignature?: string;
}

export default function HealthOverviewCard({
  healthIndex,
  exposure,
  monthlyEmi,
  remainingMonths,
  repaidPercent,
  driftSignature = "Stationary Anchor",
}: Props) {
  const score = healthIndex;

  // Determine color based on score
  const getColor = (score: number) => {
    if (score >= 70) return { stroke: "#10b981", text: "text-emerald-600" }; // Green
    if (score >= 40) return { stroke: "#f59e0b", text: "text-amber-600" }; // Yellow/Amber
    return { stroke: "#ef4444", text: "text-red-600" }; // Red
  };

  const color = getColor(score);

  // 🔹 Bigger ring
  const size = 168;
  const radius = 68;
  const stroke = 10;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    requestAnimationFrame(() => {
      setOffset(circumference - progress);
    });
  }, [circumference, progress]);

  return (
    <div className="bg-white rounded-[26px] border border-slate-200 shadow-sm p-6 w-[320px]">

      {/* ===== HEALTH RING ===== */}
      <div className="relative flex items-center justify-center mt-4">
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={stroke}
          />

          {/* Progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color.stroke}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition:
                "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1), stroke 0.5s ease-in-out",
            }}
          />
        </svg>

        {/* Center Text */}
        <div className="absolute flex flex-col items-center justify-center">
          <div className={`text-[36px] font-extrabold ${color.text} leading-none transition-colors duration-500`}>
            {score}
          </div>
          <div className="mt-1 text-[11px] tracking-[0.22em] font-semibold text-slate-500">
            HEALTH INDEX
          </div>
        </div>
      </div>

      {/* ===== LOAN DRIFT SIGNATURE ===== */}
      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-center">
        <div className="flex items-center justify-center gap-2 text-[11px] font-semibold tracking-wide text-indigo-600">
          <Activity className="h-4 w-4" />
          LOAN DRIFT SIGNATURE™
        </div>

        <div className="mt-1 text-sm font-semibold text-slate-900">
          {driftSignature}
        </div>

        <p className="mt-1 text-[13px] text-slate-600 leading-relaxed">
          {driftSignature === "Stationary Anchor"
            ? "Highly stable risk profile with negligible movement over the last 60 days."
            : driftSignature === "Structural Drift"
            ? "Moderate risk profile showing structural changes in payment patterns."
            : driftSignature === "Kinetic Acceleration"
            ? "High risk profile with accelerating negative trends requiring immediate attention."
            : "Risk profile showing corrective recovery patterns with improving metrics."}
        </p>
      </div>

      {/* ===== METRICS ===== */}
      <div className="mt-6 grid grid-cols-2 gap-y-5 text-center">
        <Metric
          label="Exposure"
          value={`$${(exposure / 1000000).toFixed(2)}M`}
        />
        <Metric label="Monthly EMI" value={`$${(monthlyEmi / 1000).toFixed(1)}K`} />
        <Metric label="Remaining" value={`${remainingMonths} Mo`} />
        <Metric label="Repaid" value={`${repaidPercent.toFixed(1)}%`} />
      </div>
    </div>
  );
}

function Metric({ label, value }:any) {
  return (
    <div>
      <div className="text-[11px] tracking-[0.18em] font-semibold text-slate-400 uppercase">
        {label}
      </div>
      <div className="mt-1 text-[17px] font-extrabold text-slate-900">
        {value}
      </div>
    </div>
  );
}