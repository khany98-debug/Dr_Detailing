"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Maximize2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import { AlwaysPlayingVideo } from "@/components/always-playing-video";

const reels = [
  {
    id: "rolls",
    title: "Rolls-Royce Spectre",
    subtitle: "Maintenance clean",
    poster: "/media/social-posters/rolls-royce-spectre.jpg",
    video: "/media/video/rolls-royce-spectre.mp4",
    source: "https://www.tiktok.com/@drdetailing_/video/7641172284048379138",
  },
  {
    id: "defender",
    title: "Defender 110",
    subtitle: "Finished details",
    poster: "/media/social-posters/defender-110.jpg",
    video: "/media/video/defender-110.mp4",
    source: "https://www.tiktok.com/@drdetailing_/video/7644122487638330626",
  },
  {
    id: "g-wagon",
    title: "Mercedes G-Wagon",
    subtitle: "Process to finish",
    poster: "/media/social-posters/mercedes-g-wagon.jpg",
    video: "/media/video/mercedes-g-wagon.mp4",
    source: "https://www.tiktok.com/@drdetailing_/video/7656751117375720726",
  },
  {
    id: "q8",
    title: "Audi Q8",
    subtitle: "Mobile detail",
    poster: "/media/social-posters/audi-q8.jpg",
    video: "/media/video/audi-q8.mp4",
    source: "https://www.tiktok.com/@drdetailing_/video/7661405189231955222",
  },
];

export function ReelWall() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const selected = reels.find((reel) => reel.id === selectedId);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-5 sm:px-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0">
        {reels.map((reel, index) => (
          <motion.button
            key={reel.id}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelectedId(reel.id);
            }}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[9/14] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[0.55rem] border border-[rgba(201,168,102,.18)] bg-[#11100d] text-left shadow-[0_18px_45px_rgba(0,0,0,.28)] sm:w-[42vw] lg:w-auto"
            aria-label={`Open ${reel.title} film`}
          >
            {reduceMotion ? (
              <Image
                src={reel.poster}
                alt={`${reel.title} video poster`}
                fill
                sizes="(min-width: 1024px) 25vw, 78vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            ) : (
              <AlwaysPlayingVideo
                src={reel.video}
                poster={reel.poster}
                preload="metadata"
                aria-hidden="true"
                className="pointer-events-none h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />
            <span className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full border border-[rgba(225,195,126,.5)] bg-black/40 text-[var(--gold-bright)] backdrop-blur-sm transition-transform group-hover:scale-105">
              <Maximize2 className="size-4" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
              <p className="text-[0.68rem] font-semibold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
                {reel.subtitle}
              </p>
              <p className="font-display mt-2 text-xl font-medium tracking-[-0.035em] md:text-2xl">
                {reel.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reel-dialog-title"
            aria-describedby="reel-dialog-description"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] overflow-y-auto bg-black/95 p-0 backdrop-blur md:grid md:place-items-center md:p-8"
            onKeyDown={trapFocus}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedId(null);
            }}
          >
            <button
              type="button"
              autoFocus
              onClick={() => setSelectedId(null)}
              aria-label="Close video"
              className="fixed top-4 right-4 z-20 inline-flex size-12 items-center justify-center rounded-full border border-[rgba(225,195,126,.46)] bg-black/70 text-[var(--gold-bright)] backdrop-blur md:absolute md:top-5 md:right-5"
            >
              <X className="size-5" />
            </button>
            <div className="premium-surface grid min-h-dvh w-full overflow-y-auto border border-[rgba(201,168,102,.18)] md:min-h-0 md:max-w-5xl md:overflow-hidden md:rounded-[0.55rem] lg:max-h-[90dvh] lg:grid-cols-[minmax(20rem,32rem)_1fr]">
              <div className="relative flex h-[62dvh] justify-center bg-black md:h-[70dvh] lg:h-auto lg:max-h-[82dvh]">
                {reduceMotion ? (
                  <Image
                    src={selected.poster}
                    alt={`${selected.title} video poster`}
                    fill
                    sizes="(min-width: 1024px) 32rem, 100vw"
                    className="object-contain"
                  />
                ) : (
                  <AlwaysPlayingVideo
                    key={selected.video}
                    src={selected.video}
                    poster={selected.poster}
                    preload="auto"
                    aria-label={`${selected.title} detailing film`}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between border-t border-[rgba(201,168,102,.18)] p-7 pb-28 lg:border-t-0 lg:border-l lg:p-10">
                <div>
                  <p className="text-[0.68rem] font-bold tracking-[0.14em] text-[var(--gold-bright)] uppercase">
                    {selected.subtitle}
                  </p>
                  <h2
                    id="reel-dialog-title"
                    className="font-display mt-4 text-4xl font-medium tracking-[-0.045em] lg:text-5xl"
                  >
                    {selected.title}
                  </h2>
                  <p id="reel-dialog-description" className="text-readable mt-5 text-sm leading-7">
                    An authorised DR Detailing social-media export, served locally and
                    without platform tracking.
                  </p>
                </div>
                <Link
                  href={selected.source}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.12em] text-[var(--gold-bright)] uppercase hover:text-white"
                >
                  View on TikTok <ExternalLink className="size-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
