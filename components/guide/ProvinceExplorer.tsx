"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

type Panel = {
  id: string;
  name: string;
  /** Two-letter code and place on the desktop map (column, row) */
  code: string;
  at: [col: number, row: number];
  content: ReactNode;
};

const CHANGE = "province-change";
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener(CHANGE, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(CHANGE, cb);
  };
};
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

// Last province chosen, so jumping to another section (#why) does not reset the explorer
let chosen = "";

/**
 * Pick a province, see only its universities. Phones and tablets: a sticky row of provinces.
 * Desktop: a tile map, each province where it sits in Canada. The choice lives in the URL (#ontario),
 * so a province can be linked to directly. Every panel stays in the HTML for search engines.
 */
export function ProvinceExplorer({ heading, description, panels }: { heading: ReactNode; description: ReactNode; panels: Panel[] }) {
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
  const top = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const reveal = () => requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" }));

  // Opened through a link such as …#manitoba: bring that province into view
  useEffect(() => {
    const onHash = () => {
      if (chosen && window.location.hash === `#${chosen}`) reveal();
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Phones: keep the chosen province visible in the sideways-scrolling row
  useEffect(() => {
    const row = list.current;
    const tab = row?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (row && tab && !isDesktop()) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  }, [active]);

  const select = (id: string, scroll: boolean) => {
    window.history.replaceState(window.history.state, "", `#${id}`);
    window.dispatchEvent(new Event(CHANGE));
    if (scroll) reveal();
  };

  const pick = (id: string) => {
    const desktop = isDesktop();
    select(id, !desktop);
    // Desktop: the map stays in view; if the province starts too low to notice, move the map up
    if (desktop && top.current && top.current.getBoundingClientRect().top > window.innerHeight * 0.7)
      map.current?.scrollIntoView({ block: "start" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    // On the map, arrows follow the map from west to east
    const order = isDesktop() ? [...panels].sort((a, b) => a.at[0] - b.at[0] || a.at[1] - b.at[1]) : panels;
    const i = order.findIndex((p) => p.id === active);
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: order.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = order[(to + order.length) % order.length];
    select(next.id, false);
    document.getElementById(`tab-${next.id}`)?.focus({ preventScroll: true });
  };

  return (
    <div>
      {/* Desktop: one black panel holding heading, map and description. Phones: the wrappers dissolve. */}
      <div ref={map} className="max-lg:contents lg:grid lg:scroll-mt-4 lg:grid-cols-8 lg:grid-rows-[minmax(8.5rem,auto)_8.5rem_minmax(8.5rem,auto)] lg:gap-2.5 lg:rounded-[2.5rem] lg:bg-black lg:p-10 lg:text-white xl:p-12">
        <div className="lg:col-span-7 lg:row-start-1 lg:pr-10">{heading}</div>
        <div className="lg:col-span-6 lg:row-start-3 lg:self-end">{description}</div>
        <div className="sticky top-16 z-20 -mx-4 mt-6 border-b border-line bg-white sm:-mx-6 lg:contents">
          {/* Fade: more provinces to the right */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent lg:hidden" />
          <div
            ref={list}
            role="tablist"
            aria-label="Choose a province"
            onKeyDown={onKeyDown}
            className="relative flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:contents"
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
                  onClick={() => pick(p.id)}
                  style={{ gridColumn: p.at[0], gridRow: p.at[1] }}
                  className={`min-h-11 shrink-0 rounded-full px-4 text-left text-[0.95rem] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-white max-lg:focus-visible:outline-black lg:flex lg:h-[8.5rem] lg:flex-col lg:justify-between lg:rounded-2xl lg:p-3 lg:whitespace-normal xl:p-4 ${
                    on
                      ? "bg-primary-600 text-white"
                      : "bg-mist text-ink hover:bg-cloud lg:bg-white/12 lg:text-white lg:hover:bg-white lg:hover:text-black"
                  }`}
                >
                  <span aria-hidden="true" className="hidden font-display text-[2.6rem] leading-none font-bold lg:block xl:text-5xl">
                    {p.code}
                  </span>
                  <span className="lg:text-xs lg:leading-tight lg:font-medium xl:text-sm xl:leading-tight">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div ref={top} className="min-w-0 scroll-mt-11 pt-7 lg:scroll-mt-0 lg:pt-12">
        {panels.map((p, i) => {
          const next = panels[(i + 1) % panels.length];
          return (
            <div key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} hidden={p.id !== active} className="province-panel">
              {p.content}
              <button
                type="button"
                onClick={() => {
                  select(next.id, true);
                  // This button disappears with its panel: hand keyboard focus to the new province
                  document.getElementById(`tab-${next.id}`)?.focus({ preventScroll: true });
                }}
                className="group mt-4 flex min-h-14 w-full items-center justify-between rounded-2xl bg-black px-5 text-left font-semibold text-white transition-colors hover:bg-primary-600 sm:mt-6 sm:min-h-20 sm:rounded-3xl sm:px-8 sm:text-xl"
              >
                <span>
                  <span className="font-normal text-white/75">Next province: </span>
                  {next.name}
                </span>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:translate-x-1 sm:size-7" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
