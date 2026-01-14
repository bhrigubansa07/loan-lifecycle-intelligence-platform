import { useParams } from "react-router-dom";

export default function FacilityDetail() {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs text-slate-400 tracking-wide">FACILITY</p>
        <h1 className="text-xl font-semibold text-slate-900">
          Acme Corp Logistics
        </h1>
        <p className="text-sm text-slate-400">{id}</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-4">
        <MiniStat label="Exposure" value="$12,50,000" />
        <MiniStat label="Risk Score" value="88" />
        <MiniStat label="Status" value="Healthy" />
      </div>

      {/* Risk Insight */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-xs font-semibold text-amber-700 tracking-wide">
          RISK SIGNAL
        </p>
        <p className="mt-1 text-sm text-slate-800">
          Structural Drift detected; deterioration currently masked by stable
          repayment behavior.
        </p>
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold text-slate-500 tracking-wide">
          RECENT ACTIVITY
        </p>

        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex justify-between">
            <span>Risk score updated</span>
            <span className="text-slate-400">2h ago</span>
          </li>
          <li className="flex justify-between">
            <span>Payment received</span>
            <span className="text-slate-400">1d ago</span>
          </li>
          <li className="flex justify-between">
            <span>Behavioral anomaly flagged</span>
            <span className="text-slate-400">3d ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ----------------------- */

function MiniStat({ label, value }: any) {
  return (
    <div className="rounded-lg bg-white border border-slate-200 p-4">
      <p className="text-xs tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}
