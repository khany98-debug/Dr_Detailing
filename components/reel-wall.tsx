"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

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
        'button:not([disabled]), [href], video[controls], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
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
            className="group relative aspect-[9/14] overflow-hidden rounded-[0.35rem] bg-[#111517] text-left"
            aria-label={`Play ${reel.title} video`}
          >
            <Image
              src={reel.poster}
              alt={`${reel.title} video poster`}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
            <span className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full border border-white/25 bg-black/25 backdrop-blur-sm transition-transform group-hover:scale-105">
              <Play className="ml-0.5 size-4 fill-white" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
              <p className="text-[0.55rem] font-semibold tracking-[0.13em] text-white/52 uppercase">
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
            className="fixed inset-0 z-[90] grid place-items-center bg-black/94 p-4 backdrop-blur md:p-8"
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
              className="absolute top-5 right-5 z-10 inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-black/50"
            >
              <X className="size-5" />
            </button>
            <div className="grid max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[0.4rem] border border-white/10 bg-[#0d1113] lg:grid-cols-[minmax(20rem,32rem)_1fr]">
              <div className="relative flex max-h-[82vh] justify-center bg-black">
                <video
                  key={selected.video}
                  controls
                  autoPlay={!reduceMotion}
                  playsInline
                  poster={selected.poster}
                  preload="metadata"
                  className="max-h-[82vh] w-auto max-w-full"
                >
                  <source src={selected.video} type="video/mp4" />
                </video>
              </div>
              <div className="flex flex-col justify-between border-t border-white/10 p-7 lg:border-t-0 lg:border-l lg:p-10">
                <div>
                  <p className="text-[0.62rem] font-bold tracking-[0.14em] text-white/58 uppercase">
                    {selected.subtitle}
                  </p>
                  <h2
                    id="reel-dialog-title"
                    className="font-display mt-4 text-4xl font-medium tracking-[-0.045em] lg:text-5xl"
                  >
                    {selected.title}
                  </h2>
                  <p id="reel-dialog-description" className="mt-5 text-sm leading-7 text-white/52">
                    An authorised DR Detailing social-media export, served locally and
                    without platform tracking.
                  </p>
                </div>
                <Link
                  href={selected.source}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.12em] text-white/60 uppercase hover:text-white"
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
