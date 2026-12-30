"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpenCheck, X } from "lucide-react";

/**
 * Phones and tablets: a floating "Contents" button that appears once the reader has scrolled
 * past the in-page contents list, and opens a bottom sheet listing every section.
 * Uses the native <dialog> element, so Escape, focus handling and the backdrop come for free.
 */
export function GuideContentsButton({ items, watchId }: { items: [id: string, label: string][]; watchId: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [past, setPast] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const visible = past && !atFooter;

  // Show the button only after the inline contents list has scrolled out of view
  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    // The root is stretched far below the screen, so the target only stops intersecting once it is
    // above the top edge. That state change fires even when a link jumps straight past the target.
    const io = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), { rootMargin: "0px 0px 100000px 0px" });
    io.observe(target);
    // Step aside at the footer so the button never covers its links
    const footer = document.querySelector("body footer:last-of-type");
    const footerIo = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    if (footer) footerIo.observe(footer);
    return () => {
      io.disconnect();
      footerIo.disconnect();
    };
  }, [watchId]);

  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={`fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-card-hover transition-all duration-200 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        <BookOpenCheck aria-hidden="true" className="size-5" />
        Contents
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="guide-contents-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 mt-auto max-h-[80vh] w-full max-w-none rounded-t-3xl bg-white p-0 text-ink backdrop:bg-black/50"
      >
        <div className="sticky top-0 flex items-center gap-3 border-b border-line bg-white px-5 py-4">
          <BookOpenCheck aria-hidden="true" className="size-5 text-primary-600" />
          <p id="guide-contents-title" className="font-bold">
            Jump to a section
          </p>
          <button type="button" onClick={close} className="ml-auto rounded-full p-2 hover:bg-mist">
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <ol className="px-3 py-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {items.map(([id, label], i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={close}
                className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-[0.95rem] hover:bg-mist hover:text-primary-700"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">
                  {i + 1}
                </span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ol>
      </dialog>
    </div>
  );
}
