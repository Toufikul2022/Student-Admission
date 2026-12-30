"use client";

import { useEffect, useState } from "react";

/** Step links beside the journey timeline; the step being read is highlighted. */
export function JourneyNav({ steps }: { steps: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // A thin band 40% down the screen decides which step is "current"
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.id.slice(5)) - 1);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    steps.forEach((_, i) => {
      const el = document.getElementById(`step-${i + 1}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [steps]);

  return (
    <nav aria-label="Journey steps" className="mt-8 hidden lg:block">
      <ol className="border-l-2 border-line">
        {steps.map((title, i) => {
          const on = i === active;
          return (
            <li key={title}>
              <a
                href={`#step-${i + 1}`}
                aria-current={on ? "step" : undefined}
                className={`-ml-0.5 flex gap-3 border-l-2 py-2 pl-5 text-[0.95rem] transition-colors duration-200 ${
                  on ? "border-primary-600 font-semibold text-black" : "border-transparent text-slate hover:border-primary-200 hover:text-black"
                }`}
              >
                <span className={`w-4 shrink-0 font-display font-bold tabular-nums ${on ? "text-primary-600" : ""}`}>{i + 1}</span>
                <span>{title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
