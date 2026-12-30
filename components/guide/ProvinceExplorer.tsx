"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

type Panel = { id: string; name: string; content: ReactNode };

const CHANGE = "province-change";
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener(CHANGE, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(CHANGE, cb);
  };
};

// Last province chosen, so jumping to another section (#why) does not reset the explorer
let chosen = "";

/**
 * Pick a province, see only its universities. The choice lives in the URL (#ontario), so a province
 * can be linked to directly. Every panel stays in the HTML for search engines.
 */
export function ProvinceExplorer({ panels }: { panels: Panel[] }) {
  const hash = useSyncExternalStore(
    subscribe,
    () => {
      const h = window.location.hash.slice(1);
      if (panels.some((p) => p.id === h)) chosen = h;
      return chosen;
    },
    () => "",
  );
  const active = panels.find((p) => p.id === hash)?.id ?? panels[0].id;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // Opened through a link such as …#manitoba: bring the explorer into view
  useEffect(() => {
    if (hash && window.location.hash === `#${hash}`) root.current?.scrollIntoView({ block: "start" });
  }, [hash]);

  // Phones: keep the chosen province visible in the sideways-scrolling row
  useEffect(() => {
    const row = list.current;
    const tab = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const select = (id: string) => {
    window.history.replaceState(window.history.state, "", `#${id}`);
    window.dispatchEvent(new Event(CHANGE));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const i = panels.findIndex((p) => p.id === active);
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: panels.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = panels[(to + panels.length) % panels.length];
    select(next.id);
    document.getElementById(`tab-${next.id}`)?.focus({ preventScroll: true });
  };

  return (
    <div ref={root} className="scroll-mt-16 lg:grid lg:scroll-mt-28 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
      <div className="sticky top-16 z-20 -mx-4 border-b border-line bg-white sm:-mx-6 lg:top-28 lg:mx-0 lg:self-start lg:border-b-0">
        {/* Fade: more provinces to the right */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent lg:hidden" />
        <div
          ref={list}
          role="tablist"
          aria-label="Choose a province"
          onKeyDown={onKeyDown}
          className="relative flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:flex-col lg:gap-0 lg:border-l-2 lg:border-line lg:p-0"
        >
          {panels.map((p) => {
            const on = p.id === active;
            return (
              <button
                key={p.id}
                id={`tab-${p.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${p.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(p.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-left text-[0.95rem] font-semibold whitespace-nowrap transition-colors lg:-ml-0.5 lg:min-h-12 lg:rounded-none lg:border-l-4 lg:px-5 lg:text-lg ${
                  on
                    ? "bg-primary-600 text-white lg:border-primary-600 lg:bg-transparent lg:text-black"
                    : "bg-mist text-ink hover:bg-cloud lg:border-transparent lg:bg-transparent lg:text-slate lg:hover:border-primary-200 lg:hover:bg-transparent lg:hover:text-black"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>
      </div>
      <div className="min-w-0 pt-7 lg:pt-0">
        {panels.map((p, i) => (
          <div key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} hidden={p.id !== active}>
            {p.content}
            {/* The province list is far above by now on phones and tablets */}
            <button
              type="button"
              onClick={() => select(panels[(i + 1) % panels.length].id)}
              className="mt-4 flex min-h-14 w-full items-center justify-between rounded-2xl bg-black px-5 text-left font-semibold text-white transition-colors hover:bg-primary-600 lg:hidden"
            >
              <span>
                <span className="font-normal text-white/75">Next province: </span>
                {panels[(i + 1) % panels.length].name}
              </span>
              <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
