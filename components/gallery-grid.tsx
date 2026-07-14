"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { galleryItems } from "@/content/gallery";
import { cn } from "@/lib/utils";

const filters = [
  ["all", "All work"],
  ["restore", "Restore"],
  ["refine", "Refine"],
  ["protect", "Protect"],
  ["maintenance", "Maintain"],
] as const;

type Filter = (typeof filters)[number][0];

export function GalleryGrid({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const items = useMemo(() => {
    const filtered =
      filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [filter, limit]);

  const selected = galleryItems.find((item) => item.id === selectedId);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [selected]);

  function trapFocus(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getAttribute("aria-hidden") !== "true");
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
  }

  return (
    <>
      {!limit && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-[0.64rem] font-bold tracking-[0.12em] uppercase transition-colors",
                filter === value
                  ? "border-white bg-white text-black"
                  : "border-white/15 text-white/55 hover:border-white/35 hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <motion.div layout={!reduceMotion} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <motion.button
              layout={!reduceMotion}
              key={item.id}
              type="button"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelectedId(item.id);
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group relative overflow-hidden rounded-[0.35rem] bg-[#111517] text-left",
                index % 5 === 0 ? "aspect-[4/5] sm:row-span-2 sm:aspect-auto" : "aspect-[4/3]",
              )}
              aria-label={`Open ${item.vehicle} image`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.58rem] font-semibold tracking-[0.13em] text-white/55 uppercase">
                  {item.service}
                </p>
                <p className="font-display mt-1 text-2xl font-medium tracking-[-0.035em]">
                  {item.vehicle}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-dialog-title"
            aria-describedby="gallery-dialog-description"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/92 p-4 backdrop-blur-sm md:p-8"
            onKeyDown={trapFocus}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedId(null);
            }}
          >
            <button
              type="button"
              autoFocus
              aria-label="Close image"
              onClick={() => setSelectedId(null)}
              className="absolute top-5 right-5 z-10 inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/50"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              className="grid max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-[0.4rem] border border-white/10 bg-[#0d1113] lg:grid-cols-[1fr_20rem]"
            >
              <div className="relative min-h-[58vh] bg-black">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(min-width: 1024px) 75vw, 100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col justify-between border-t border-white/10 p-7 lg:border-t-0 lg:border-l">
                <div>
                  <p className="text-[0.62rem] font-bold tracking-[0.14em] text-white/58 uppercase">
                    {selected.service}
                  </p>
                  <h2
                    id="gallery-dialog-title"
                    className="font-display mt-4 text-4xl font-medium tracking-[-0.045em]"
                  >
                    {selected.vehicle}
                  </h2>
                  <p
                    id="gallery-dialog-description"
                    className="mt-5 text-sm leading-7 text-white/52"
                  >
                    {selected.alt}
                  </p>
                </div>
                <Link
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.12em] text-white/60 uppercase hover:text-white"
                >
                  View original post <ExternalLink className="size-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
