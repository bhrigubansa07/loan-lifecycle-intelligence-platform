interface Props {
  onOpenActionQueue?: () => void;
  pendingCount?: number;
}

export default function TodaysPriority({ onOpenActionQueue, pendingCount }: Props) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-indigo-200 bg-gradient-to-r from-indigo-50 to-white px-4 py-2.5">
      <div className="flex items-center gap-3 flex-1">
        {/* Icon */}
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold flex-shrink-0">
          ◎
        </div>

        {/* Label + Content */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0 text-[12px] leading-snug">
          <span className="text-[10px] font-black tracking-widest uppercase text-indigo-700">
            Today's Priority:
          </span>

          <span className="text-slate-800 font-medium">
            Focus on loans exhibiting{" "}
            <span className="font-black text-slate-900">
              Kinetic Acceleration
            </span>
            ; intervention windows are narrowing for high-exposure facilities.
          </span>
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={onOpenActionQueue}
        className="text-[10px] font-black text-indigo-700 hover:text-indigo-800 transition-colors whitespace-nowrap flex-shrink-0 flex items-center gap-1.5"
      >
        <span>ACTION QUEUE →</span>
        {typeof pendingCount === "number" && pendingCount > 0 && (
          <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-rose-500 text-[9px] text-white font-black">
            {pendingCount}
          </span>
        )}
      </button>
    </div>
  );
}
