import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import type { IntelligenceMode } from "../../config/modeConfig";
import { getModeConfig } from "../../config/modeConfig";

interface ModeButtonProps {
  mode: IntelligenceMode;
  isActive: boolean;
  onClick: () => void;
}

export default function ModeButton({ mode, isActive, onClick }: ModeButtonProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  const config = getModeConfig(mode);

  // Update tooltip position
  useEffect(() => {
    if (!showTooltip || !buttonRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    
    // Position below button, centered
    const top = buttonRect.bottom + 8 + window.scrollY;
    const left = buttonRect.left + buttonRect.width / 2 + window.scrollX;
    
    setTooltipPosition({ top, left });
  }, [showTooltip]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={onClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className={`
          px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all duration-200
          cursor-pointer
          ${isActive
            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
            : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-300"
          }
        `}
        aria-label={`${config.label} - ${config.description}`}
      >
        {mode.toUpperCase()}
      </button>

      {showTooltip &&
        createPortal(
          <div
            ref={tooltipRef}
            style={{
              position: "fixed",
              top: tooltipPosition.top,
              left: tooltipPosition.left,
              transform: "translateX(-50%)",
              zIndex: 60,
            }}
            className="
              pointer-events-none
              bg-slate-900 text-white
              px-4 py-3 rounded-lg
              shadow-xl border border-slate-800/60
              max-w-[280px] min-w-[240px]
              whitespace-normal break-words
              leading-relaxed
              animate-[tooltipFadeIn_180ms_ease-out_forwards]
            "
            role="tooltip"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <h4 className="text-[11px] font-black uppercase tracking-wider text-indigo-400 mb-2">
              {config.tooltip.title}
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {config.tooltip.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            {/* Arrow pointing up */}
            <span
              className="
                absolute left-1/2 bottom-full -translate-x-1/2 translate-y-1/2
                w-2.5 h-2.5 bg-slate-900 rotate-45
                border-l border-t border-slate-800/60
              "
            />
          </div>,
          document.body
        )}
    </>
  );
}

