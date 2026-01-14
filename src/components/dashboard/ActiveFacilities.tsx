const facilities = [
  {
    name: "Acme Corp Logistics",
    id: "LN-2024-001",
    exposure: "$12,50,000",
    score: 88,
    status: "HEALTHY",
  },
  {
    name: "Horizon Real Estate",
    id: "LN-2024-002",
    exposure: "$34,00,000",
    score: 62,
    status: "WATCH",
  },
  {
    name: "Stellar Manufacturing",
    id: "LN-2024-003",
    exposure: "$8,50,000",
    score: 32,
    status: "HIGH RISK",
  },
  {
    name: "Global Tech Solns",
    id: "LN-2024-004",
    exposure: "$4,50,000",
    score: 94,
    status: "HEALTHY",
  },
];

export default function ActiveFacilities() {
  return (
    <section className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <h3 className="text-[13px] font-black tracking-wide text-slate-900">
            ACTIVE FACILITIES
          </h3>
          <span className="text-[10px] font-medium text-slate-400">
            INVENTORY
          </span>
        </div>

        <button className="text-[11px] font-black text-slate-400 hover:text-slate-600 transition-colors">
          FULL PORTFOLIO →
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {facilities.map((f) => (
          <FacilityCard key={f.id} facility={f} />
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- */

function FacilityCard({ facility }: any) {
  const scoreColor =
    facility.score >= 85
      ? "bg-emerald-100 text-emerald-700"
      : facility.score >= 60
      ? "bg-amber-100 text-amber-700"
      : "bg-rose-100 text-rose-700";

  const statusColor =
    facility.status === "HEALTHY"
      ? "bg-emerald-50 text-emerald-700"
      : facility.status === "WATCH"
      ? "bg-amber-50 text-amber-700"
      : "bg-rose-50 text-rose-700";

  return (
    <div
      className="
        rounded-xl bg-white border border-slate-200
        p-4 transition
        hover:shadow-[0_4px_12px_rgba(15,23,42,0.08)]
        hover:-translate-y-[1px]
        cursor-pointer
      "
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-500 flex-shrink-0">
            {facility.name[0]}
          </div>

          <div>
            <p className="text-[12px] font-black text-slate-900 leading-tight">
              {facility.name}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">{facility.id}</p>
          </div>
        </div>

        <span
          className={`text-[11px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 ${scoreColor}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${scoreColor.includes('emerald') ? 'bg-emerald-500' : scoreColor.includes('amber') ? 'bg-amber-500' : 'bg-rose-500'}`} />
          {facility.score}
        </span>
      </div>

      {/* Exposure */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span className="tracking-wide font-black">EXPOSURE</span>
          <span className="font-black text-slate-900">
            {facility.exposure}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between pt-3 border-t border-slate-100">
        <span
          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${statusColor}`}
        >
          {facility.status}
        </span>

        <span className="text-slate-300 text-base">→</span>
      </div>
    </div>
  );
}
