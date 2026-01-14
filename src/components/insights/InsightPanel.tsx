export default function InsightPanel({
    open,
    onClose,
    title,
    description,
  }: {
    open: boolean;
    onClose: () => void;
    title: string;
    description: string;
  }) {
    if (!open) return null;
  
    return (
      <div className="fixed inset-0 z-40 flex justify-end">
        <div
          className="absolute inset-0 bg-black/20"
          onClick={onClose}
        />
        <div
          className="relative w-[420px] h-full bg-white shadow-xl p-6"
        >
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {description}
          </p>
  
          <div className="mt-6 text-xs text-slate-500">
            AI-derived signal based on behavioral drift patterns and
            portfolio-level sensitivity analysis.
          </div>
        </div>
      </div>
    );
  }
  