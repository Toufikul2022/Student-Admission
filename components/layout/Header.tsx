"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string; lines?: readonly [string, string]; children?: readonly { label: string; href: string }[] };
const NAV: readonly NavItem[] = siteConfig.nav;

function matches(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Active if it matches and no longer (more specific) nav item also matches. */
function isActive(pathname: string, href: string) {
  return (
    matches(pathname, href) &&
    !NAV.some((n) => n.href.length > href.length && matches(pathname, n.href))
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Desktop dropdown opened by click/tap (hover and keyboard focus also open it via CSS)
  const [subOpen, setSubOpen] = useState<string | null>(null);

  // Close the mobile menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSubOpen(null);
        // Let keyboard users close a dropdown that is open because it has focus
        const el = document.activeElement as HTMLElement | null;
        if (el?.closest("[data-dropdown]")) el.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close the desktop dropdown when clicking anywhere outside it
  useEffect(() => {
    if (!subOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-dropdown]")) setSubOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [subOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/95">
      <div className="flex h-16 w-full items-center gap-2 px-3 sm:gap-4 sm:px-4 sm:px-6 lg:h-[5.5rem] lg:px-8">
        <Logo />

        <nav aria-label="Main" className="ml-3 hidden xl:block min-[1440px]:ml-6 2xl:ml-10">
          <ul className="flex items-center gap-0.5 2xl:gap-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              const linkClass = cn(
                "relative block px-2 py-2 text-[0.9rem] leading-[1.25] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 min-[1440px]:px-3 min-[1440px]:text-[0.95rem] min-[1440px]:after:inset-x-3",
                active ? "text-primary-700 after:bg-primary-700" : "text-ink hover:text-primary-700",
              );
              if (!item.children?.length) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass}>
                      {item.lines ? (
                        <>
                          <span className="block min-[1800px]:inline">{item.lines[0]}</span>{" "}
                          <span className="block min-[1800px]:inline">{item.lines[1]}</span>
                        </>
                      ) : (
                        item.label
                      )}
                    </Link>
                  </li>
                );
              }
              const isOpen = subOpen === item.href;
              const menuId = `submenu-${item.href.replace(/\W+/g, "")}`;
              return (
                <li key={item.href} data-dropdown className="group relative flex items-center">
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={cn(linkClass, "pr-1 after:right-1 min-[1440px]:pr-1 min-[1440px]:after:right-1")}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={menuId}
                    onClick={(e) => {
                      if (isOpen) {
                        setSubOpen(null);
                        e.currentTarget.blur(); // otherwise focus keeps the menu open
                      } else setSubOpen(item.href);
                    }}
                    className="mr-1 rounded-full p-1 text-ink transition-colors hover:bg-mist hover:text-primary-700"
                  >
                    <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform group-hover:rotate-180", isOpen && "rotate-180")} />
                    <span className="sr-only">{`${item.label} submenu`}</span>
                  </button>
                  {/* pt-3 bridges the gap so the menu stays open while the pointer moves down */}
                  <div
                    className={cn(
                      "absolute top-full left-0 z-50 pt-3",
                      isOpen ? "block" : "hidden group-focus-within:block group-hover:block",
                    )}
                  >
                    <ul id={menuId} className="min-w-64 rounded-2xl border border-line bg-white p-2 shadow-card-hover">
                      {item.children.map((c) => {
                        const cActive = pathname === c.href;
                        return (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={() => setSubOpen(null)}
                              aria-current={cActive ? "page" : undefined}
                              className={cn(
                                "block rounded-xl px-4 py-3 text-[0.95rem] font-medium whitespace-nowrap",
                                cActive ? "bg-primary-50 text-primary-700" : "text-ink hover:bg-mist hover:text-primary-700",
                              )}
                            >
                              {c.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/contact" className={buttonClasses("accent", "sm", "px-3 sm:h-11 sm:px-6 sm:text-base xl:max-[1439px]:px-4 xl:max-[1439px]:text-[0.95rem]")}>
            Contact Us
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-ink hover:bg-mist xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main (mobile)"
        hidden={!open}
        className="border-t border-line bg-white xl:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href) && !item.children?.some((c) => c.href === pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-base font-semibold",
                    active ? "bg-primary-50 text-primary-700" : "text-ink hover:bg-mist",
                  )}
                >
                  {item.label}
                </Link>
                {item.children?.length ? (
                  <ul className="mb-1 ml-4 border-l-2 border-line pl-2">
                    {item.children.map((c) => {
                      const cActive = pathname === c.href;
                      return (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setOpen(false)}
                            aria-current={cActive ? "page" : undefined}
                            className={cn(
                              "block rounded-xl px-4 py-2.5 text-[0.95rem] font-medium",
                              cActive ? "bg-primary-50 text-primary-700" : "text-slate hover:bg-mist hover:text-ink",
                            )}
                          >
                            {c.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
