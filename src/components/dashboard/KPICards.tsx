import {
  BanknotesIcon,
  ChartBarIcon,
  UsersIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { HelpCircle } from "lucide-react";
import InsightTooltip from "../ui/InsightTooltip";

const kpis = [
  {
    label: "ACTIVE EXPOSURE",
    value: "$12.4M",
    delta: "+12%",
    sub: "vs last quarter",
    icon: BanknotesIcon,
    iconBg: "bg-emerald-50",
    iconFg: "text-emerald-600",
    deltaColor: "text-emerald-600",
    tooltip:
      "Total principal at risk across all currently active facilities in the portfolio.",
  },
  {
    label: "AVG PORTFOLIO HEALTH",
    value: "74.2",
    delta: "+2.1",
    sub: "points improvement",
    icon: ChartBarIcon,
    iconBg: "bg-indigo-50",
    iconFg: "text-indigo-600",
    deltaColor: "text-emerald-600",
    tooltip:
      "Weighted average of risk scores for all active loans, normalized to a 0–100 scale.",
  },
  {
    label: "BORROWER BASE",
    value: "142",
    delta: "+4",
    sub: "new accounts",
    icon: UsersIcon,
    iconBg: "bg-violet-50",
    iconFg: "text-violet-600",
    deltaColor: "text-emerald-600",
    tooltip:
      "Total count of unique borrowing entities currently serviced by the platform.",
  },
  {
    label: "CRITICAL ALERTS",
    value: "08",
    delta: "-2",
    sub: "resolved this week",
    icon: ExclamationTriangleIcon,
    iconBg: "bg-rose-50",
    iconFg: "text-rose-600",
    deltaColor: "text-rose-600",
    tooltip:
      "Number of loans currently breaching configured critical thresholds this week.",
  },
];

export default function KPICards() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;

        return (
          <div
            key={kpi.label}
            className="
              relative bg-white rounded-xl px-4 pt-3.5 pb-3
              border border-slate-100
              shadow-[0_1px_2px_rgba(0,0,0,0.04)]
              hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]
              transition-shadow duration-200 ease-out
              group
            "
          >
            {/* Icon */}
            <div
              className={`
                w-6 h-6 rounded-lg flex items-center justify-center
                ${kpi.iconBg}
                transition-transform duration-200 ease-out
                group-hover:-translate-y-[1px]
              `}
            >
              <Icon className={`w-3.5 h-3.5 ${kpi.iconFg}`} />
            </div>

            {/* Label + information tooltip */}
            <div className="mt-2.5">
              {kpi.tooltip ? (
                <InsightTooltip content={kpi.tooltip}>
                  <div className="inline-flex items-center gap-1 cursor-help">
                    <p className="text-[9px] uppercase tracking-widest text-slate-500 font-black">
                      {kpi.label}
                    </p>
                    <HelpCircle
                      size={11}
                      className="text-slate-400 group-hover:text-slate-600 transition-colors"
                    />
                  </div>
                </InsightTooltip>
              ) : (
                <p className="text-[9px] uppercase tracking-widest text-slate-500 font-black">
                  {kpi.label}
                </p>
              )}
            </div>

            {/* Value */}
            <p className="mt-0.5 text-[24px] font-bold text-slate-900 leading-tight">
              {kpi.value}
            </p>

            {/* Delta */}
            <div className="mt-1 flex items-center gap-1 text-[11px]">
              <span className={`font-black ${kpi.deltaColor}`}>
                {kpi.delta}
              </span>
              <span className="text-slate-500 font-medium">{kpi.sub}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
