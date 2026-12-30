"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const LIMIT = { 3: "phone-limit-3", 4: "phone-limit-4", 8: "phone-limit-8" } as const;

/** Phones: show the first rows of a long table, the rest after a tap. Larger screens show every row. */
export function PhoneShowMore({ rows, label, className = "", children }: { rows: keyof typeof LIMIT; label: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${open ? "" : LIMIT[rows]} ${className}`}>
      {children}
      {!open && (
        <button
          type="button"
          onClick={(e) => {
            // The button goes away: hand focus to the table so keyboard and screen reader users keep their place
            const table = e.currentTarget.parentElement?.querySelector("table");
            table?.setAttribute("tabindex", "-1");
            table?.focus({ preventScroll: true });
            setOpen(true);
          }}
          className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-black bg-white px-5 font-semibold text-black sm:hidden"
        >
          {label}
          <ChevronDown aria-hidden="true" className="size-5 text-primary-600" />
        </button>
      )}
    </div>
  );
}
