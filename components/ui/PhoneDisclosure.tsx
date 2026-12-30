"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Tap-to-open block for phones. From the `sm` breakpoint up the panel is always shown and the
 * button is gone, so larger screens are unaffected. The text is always in the HTML.
 * Place it inside a card: the tap area covers the whole header row.
 */
export function PhoneDisclosure({
  titleId,
  header,
  summary,
  children,
  defaultOpen = false,
  dark = false,
  onGrey = false,
  headerClassName,
  panelClassName,
}: {
  /** id of the heading inside `header`; names the button */
  titleId: string;
  header: ReactNode;
  /** Stays visible while closed, between header and panel (e.g. program length) */
  summary?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  dark?: boolean;
  /** Card is grey: use a white arrow button so it stands out */
  onGrey?: boolean;
  headerClassName?: string;
  panelClassName?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  return (
    <>
      <div className={cn("relative pr-12 sm:pr-0", headerClassName)}>
        {header}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-labelledby={titleId}
          onClick={() => setOpen((v) => !v)}
          className="absolute -inset-x-5 -top-5 -bottom-3 flex items-start justify-end rounded-2xl p-5 sm:hidden"
        >
          <span
            className={cn(
              "-mt-1 -mr-1 flex size-9 items-center justify-center rounded-full transition-[rotate,background-color] duration-200",
              open && "rotate-180",
              dark ? "bg-white/15 text-white" : onGrey ? "bg-white text-primary-700" : "bg-primary-50 text-primary-700",
            )}
          >
            <ChevronDown aria-hidden="true" className="size-5" />
          </span>
        </button>
      </div>
      {summary}
      <div id={panelId} className={cn(open ? "phone-panel" : "max-sm:hidden", panelClassName)}>
        {children}
      </div>
    </>
  );
}
