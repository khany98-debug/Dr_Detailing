"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigationScopeRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    const background = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, [data-mobile-quote-bar]"),
    );
    background.forEach((element) => {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !navigationScopeRef.current) return;
      const focusable = Array.from(
        navigationScopeRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getAttribute("aria-hidden") !== "true" && element.offsetParent);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      background.forEach((element) => {
        element.inert = false;
        element.removeAttribute("aria-hidden");
      });
      menuButton?.focus();
    };
  }, [open]);

  return (
    <div ref={navigationScopeRef}>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-[rgba(201,168,102,.18)] bg-[#080806]/92 backdrop-blur-xl"
            : "border-transparent bg-[linear-gradient(180deg,rgba(8,8,6,.72),rgba(8,8,6,0))]",
        )}
      >
        <div className="site-shell flex h-full items-center justify-between">
          <BrandMark />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {siteConfig.navigation
              .filter((item) => item.href !== "/contact")
              .map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[0.68rem] font-semibold tracking-[0.13em] text-white/70 uppercase transition-colors hover:text-[var(--gold-bright)]",
                    active && "text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[var(--gold-bright)] transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
              })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="gold-button header-quote-button hidden min-h-11 items-center justify-center rounded-full px-5 text-[0.68rem] font-bold tracking-[0.11em] uppercase transition-colors sm:inline-flex"
            >
              Request a quote
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-[rgba(225,195,126,.42)] text-[var(--gold-bright)] transition-colors hover:border-[var(--gold-bright)] lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "premium-surface fixed inset-0 z-[45] flex overflow-y-auto pt-[var(--header-height)] transition-[opacity,visibility] duration-400 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="site-shell flex min-h-full flex-1 flex-col justify-between border-t border-[rgba(201,168,102,.2)] pt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="flex flex-col">
            {siteConfig.navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="font-display flex items-center justify-between border-b border-[rgba(201,168,102,.18)] py-4 text-[clamp(2.2rem,11vw,4rem)] font-medium tracking-[-0.05em]"
              >
                <span>{item.label}</span>
                <span className="font-body text-[0.65rem] tracking-[0.15em] text-[var(--gold-bright)]">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </div>
          <div className="grid gap-4 border-t border-[rgba(201,168,102,.18)] pt-7 text-sm text-white/72 sm:grid-cols-2">
            <p>Mobile detailing across Stoke-on-Trent.</p>
            <Link className="sm:text-right" href={siteConfig.instagram} target="_blank">
              Follow @dr_detailing__
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
