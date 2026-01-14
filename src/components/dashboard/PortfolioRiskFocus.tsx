import {
  ArrowTrendingUpIcon,
  ShieldExclamationIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { HelpCircle } from "lucide-react";
import InsightTooltip from "../ui/InsightTooltip";

export default function PortfolioRiskFocus() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white px-5 py-4">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white text-xs">
          ⦿
        </div>
        <div>
          <h3 className="text-[13px] font-black text-slate-900">
            Portfolio Risk Focus
          </h3>
          <p className="text-[11px] font-medium text-slate-500">
            Behavioral Pattern Intelligence Briefing
          </p>
        </div>
      </div>

      {/* Risk bars */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <RiskBar
          tone="amber"
          icon={ShieldExclamationIcon}
          label="Emerging Risk"
          title="Structural Drift Detected"
          description="4 loans entered Structural Drift. Deterioration masked by stable payments."
        />

        <RiskBar
          tone="rose"
          icon={ArrowTrendingUpIcon}
          label="Escalating Risk"
          title="Kinetic Acceleration"
          description="2 loans show Kinetic Acceleration. Intervention window under 8 days."
          highlight
        />

        <RiskBar
          tone="emerald"
          icon={CheckCircleIcon}
          label="Stabilizing Risk"
          title="Corrective Recapture"
          description="1 loan in Corrective Recapture. Health returning to baseline."
        />
      </div>
    </section>
  );
}

function RiskBar({
  tone,
  icon: Icon,
  label,
  title,
  description,
  highlight = false,
}: {
  tone: "amber" | "rose" | "emerald";
  icon: any;
  label: string;
  title: string;
  description: string;
  highlight?: boolean;
}) {
  const styles = {
    amber: {
      badge: "bg-amber-100 text-amber-700",
      icon: "text-amber-600",
      border: "border-amber-200",
    },
    rose: {
      badge: "bg-rose-100 text-rose-700",
      icon: "text-rose-600",
      border: "border-rose-300",
    },
    emerald: {
      badge: "bg-emerald-100 text-emerald-700",
      icon: "text-emerald-600",
      border: "border-emerald-200",
    },
  }[tone];

  return (
    <div
      className={`relative rounded-lg border bg-white px-3.5 py-3 transition group ${
        highlight
          ? "shadow-[0_0_0_2px_rgba(244,63,94,0.18)]"
          : "hover:bg-slate-50"
      } ${styles.border} group-hover:shadow-[0_10px_26px_rgba(15,23,42,0.08)]`}
    >
      {/* Badge */}
      <div
        className={`mb-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${styles.badge}`}
      >
        <Icon className={`h-3 w-3 ${styles.icon}`} />
        {label}
      </div>

      {/* Text + concept tooltip */}
      <div className="flex items-start gap-1.5">
        <p className="text-[12px] font-black text-slate-900 flex-1">
          {title}
        </p>
        <InsightTooltip
          content={
            tone === "amber"
              ? "Early-stage drift signals that are emerging but not yet critical. Ideal for proactive watchlist actions."
              : tone === "rose"
              ? "Acceleration in risk vectors that narrows the intervention window. Recommended for immediate review."
              : "Facilities showing corrective behavior and returning toward baseline health."
          }
        >
          <button
            type="button"
            className="mt-0.5 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label={`${title} explanation`}
          >
            <HelpCircle size={13} />
          </button>
        </InsightTooltip>
      </div>
      <p className="mt-1 text-[11px] font-medium text-slate-600 leading-relaxed">{description}</p>

      {/* Escalation dot */}
      {highlight && (
        <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
      )}
    </div>
  );
}
