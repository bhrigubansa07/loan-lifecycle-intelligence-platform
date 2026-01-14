import { Bell, Search } from "lucide-react";

export default function TopBar() {
  return (
    <header
      className="
        fixed top-0
        left-[260px]
        right-0
        h-[72px]
        bg-white/80
        backdrop-blur-xl
        border-b border-slate-200
        z-40
        flex items-center
        px-6
      "
    >
      {/* SEARCH */}
      <div className="relative w-[420px]">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          placeholder="Search everything..."
          className="
            w-full
            rounded-full
            border border-slate-200
            bg-white
            py-2.5
            pl-11
            pr-14
            text-[13px]
            text-slate-700
            focus:outline-none
          "
        />
        <kbd
          className="
            absolute right-3 top-1/2 -translate-y-1/2
            rounded-md
            border border-slate-200
            bg-slate-50
            px-2 py-0.5
            text-[10px]
            font-semibold
            text-slate-500
          "
        >
          ⌘ K
        </kbd>
      </div>

      {/* RIGHT CONTROLS */}
      <div className="ml-auto flex items-center gap-4">
        <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-[11px] font-bold text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          SYSTEM STABLE
        </span>

        <button className="rounded-full border border-slate-200 p-2">
          <Bell className="h-5 w-5 text-slate-600" />
        </button>

        <div className="text-right leading-tight">
          <p className="text-[10px] font-bold uppercase text-slate-500">
            Portfolio Context
          </p>
          <p className="text-[11px] text-slate-700">
            Q2 Fiscal Overview
          </p>
        </div>
      </div>
    </header>
  );
}