import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

export default function InsightTooltip({
  content,
  children,
}: {
  content: string;
  children: ReactNode;
}) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
    transform: string;
  }>({
    top: 0,
    left: 0,
    transform: "translateX(-50%)",
  });

  const updatePosition = () => {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;
    if (!trigger) return;

    const triggerRect = trigger.getBoundingClientRect();
    
    const viewportPadding = 16;
    const gap = 10; // Gap between trigger and tooltip (8-12px range)
    const maxWidth = 280;
    const minWidth = 200;

    // Get tooltip width (use maxWidth as fallback if not yet measured)
    const tooltipWidth = tooltip 
      ? Math.min(maxWidth, Math.max(minWidth, tooltip.getBoundingClientRect().width || maxWidth))
      : maxWidth;
    
    // Get tooltip height (estimate if not measured)
    const tooltipHeight = tooltip 
      ? tooltip.getBoundingClientRect().height || 60
      : 60;
    
    // Position above the trigger element with gap
    const desiredTop = triggerRect.top - tooltipHeight - gap;
    
    // Ensure tooltip doesn't go above viewport
    const finalTop = Math.max(
      viewportPadding,
      desiredTop
    );
    
    // Center horizontally on trigger
    let left = triggerRect.left + triggerRect.width / 2;
    
    // Clamp to viewport boundaries
    const minLeft = viewportPadding + tooltipWidth / 2;
    const maxLeft = window.innerWidth - viewportPadding - tooltipWidth / 2;
    
    if (left < minLeft) {
      left = minLeft;
    } else if (left > maxLeft) {
      left = maxLeft;
    }

    setPosition({
      top: finalTop + window.scrollY,
      left: left + window.scrollX,
      transform: "translateX(-50%)",
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    
    // Use requestAnimationFrame to ensure tooltip is rendered before measuring
    const rafId = requestAnimationFrame(() => {
      // Small additional delay to ensure tooltip dimensions are calculated
      setTimeout(() => {
        updatePosition();
      }, 0);
    });

    const handleScroll = () => updatePosition();
    const handleResize = () => updatePosition();

    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, content]);

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-flex items-center"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
      >
        {children}
      </div>

      {isOpen &&
        createPortal(
          <div
            ref={tooltipRef}
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              transform: position.transform,
              zIndex: 60,
            }}
            className="
              pointer-events-none
              bg-slate-900 text-white text-xs
              px-3 py-2 rounded-lg
              shadow-xl border border-slate-800/60
              max-w-[280px] min-w-[200px]
              whitespace-normal break-words
              leading-relaxed
              animate-[tooltipFadeIn_180ms_ease-out_forwards]
            "
            role="tooltip"
            aria-hidden="true"
          >
            {content}
            {/* Arrow pointing down */}
            <span
              className="
                absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2
                w-2.5 h-2.5 bg-slate-900 rotate-45
                border-r border-b border-slate-800/60
              "
            />
          </div>,
          document.body
        )}
    </>
  );
}

// Inject keyframe animation if not already present
if (typeof document !== "undefined") {
  const existingStyle = document.getElementById("insight-tooltip-keyframes");
  if (!existingStyle) {
    const style = document.createElement("style");
    style.id = "insight-tooltip-keyframes";
    style.textContent = `
      @keyframes tooltipFadeIn {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(4px) scale(0.96);
        }
        to {
          opacity: 1;
          transform: translateX(-50%) translateY(0) scale(1);
        }
      }
    `;
    document.head.appendChild(style);
  }
}
