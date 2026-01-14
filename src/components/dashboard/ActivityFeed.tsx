const events = [
  "Risk score updated for LN-1762",
  "Manual review triggered for Nova Logistics",
  "Payment received from Orion Textiles",
  "Early warning cleared for LN-1984",
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-full">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Live Activity
      </h3>

      <ul className="space-y-3 text-sm text-slate-600">
        {events.map((e, i) => (
          <li key={i} className="border-b last:border-0 pb-2">
            {e}
          </li>
        ))}
      </ul>
    </div>
  );
}
