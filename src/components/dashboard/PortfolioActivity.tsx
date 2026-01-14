import { useState } from "react";
import { Clock } from "lucide-react";

const activities = [
  {
    type: "alert",
    message: "Risk threshold breached",
    loanId: "LN-2024-003",
    time: "2H AGO",
    color: "text-rose-600",
    dotColor: "bg-rose-500",
  },
  {
    type: "success",
    message: "New repayment received",
    loanId: "LN-2024-001",
    time: "4H AGO",
    color: "text-emerald-600",
    dotColor: "bg-emerald-500",
  },
  {
    type: "success",
    message: "Income update updated",
    loanId: "LN-2024-004",
    time: "1D AGO",
    color: "text-emerald-600",
    dotColor: "bg-emerald-500",
  },
  {
    type: "warning",
    message: "Collection alert sent",
    loanId: "LN-2024-002",
    time: "1D AGO",
    color: "text-amber-600",
    dotColor: "bg-amber-500",
  },
];

export default function PortfolioActivity() {
  const [showFullLog, setShowFullLog] = useState(false);
  const visibleActivities = showFullLog ? activities : activities.slice(0, 3);

  return (
    <section
      className="
        rounded-2xl bg-white border border-slate-100
        shadow-[0_10px_30px_rgba(15,23,42,0.06)]
        px-4 py-4 md:px-5 md:py-5 space-y-4
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-slate-500" />
          <h3 className="text-[13px] font-black text-slate-900">
            PORTFOLIO ACTIVITY
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setShowFullLog((prev) => !prev)}
          className="text-[10px] font-black text-slate-400 hover:text-slate-600 transition-colors"
        >
          {showFullLog ? "COLLAPSE LOG ↑" : "FULL ACTIVITY LOG →"}
        </button>
      </div>

      {/* Activity List */}
      <div className={`space-y-4 ${showFullLog ? "max-h-80 overflow-y-auto pr-1" : ""}`}>
        {visibleActivities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3">
            <span
              className={`mt-1.5 h-2 w-2 rounded-full ${activity.dotColor} flex-shrink-0`}
            />
            <div className="flex-1 min-w-0 space-y-1">
              <p className={`text-[11px] font-black ${activity.color} leading-tight`}>
                {activity.message}
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                {activity.loanId} · {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

