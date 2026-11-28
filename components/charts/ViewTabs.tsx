"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";
import { cn } from "@/lib/cn";

/**
 * Switch between views (e.g. Graph / Table) with tabs, arrow keys, or a sideways swipe.
 * All views are rendered on the server; hidden ones keep their content for search engines.
 */
export function ViewTabs({ views, label }: { views: { name: string; content: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const startX = useRef<number | null>(null);

  const select = (i: number, focus = false) => {
    const n = (i + views.length) % views.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") select(active + 1, true);
    else if (e.key === "ArrowLeft") select(active - 1, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(views.length - 1, true);
    else return;
    e.preventDefault();
  };

  const onTouchStart = (e: TouchEvent) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 60) select(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="not-prose my-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={label} onKeyDown={onKey} className="inline-flex rounded-2xl border border-line bg-mist p-1">
          {views.map((v, i) => (
            <button
              key={v.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "min-h-11 rounded-xl px-5 text-sm font-bold transition-colors",
                i === active ? "bg-primary-600 text-white shadow-card" : "text-ink hover:bg-white",
              )}
            >
              {v.name}
            </button>
          ))}
        </div>
        <p className="text-sm text-slate">Swipe or choose a view</p>
      </div>
      <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {views.map((v, i) => (
          <div
            key={v.name}
            role="tabpanel"
            id={`${uid}-panel-${i}`}
            aria-labelledby={`${uid}-tab-${i}`}
            hidden={i !== active}
            className="[&>figure]:mt-6 [&>figure]:mb-0"
          >
            {v.content}
          </div>
        ))}
      </div>
    </div>
  );
}
