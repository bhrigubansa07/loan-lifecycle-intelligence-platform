export default function SkeletonTable() {
    return (
      <div className="ai-card overflow-hidden animate-pulse">
        <div className="bg-slate-50 px-8 py-4 h-10" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-8 py-5 border-t border-slate-100"
          >
            <div className="flex-1 space-y-2">
              <div className="h-3 w-48 bg-slate-200 rounded" />
              <div className="h-2 w-24 bg-slate-200 rounded" />
            </div>
            <div className="h-6 w-24 bg-slate-200 rounded-full" />
            <div className="h-3 w-40 bg-slate-200 rounded" />
            <div className="h-3 w-24 bg-slate-200 rounded" />
            <div className="h-6 w-20 bg-slate-200 rounded-full" />
          </div>
        ))}
      </div>
    );
  }
  