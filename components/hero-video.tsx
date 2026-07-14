"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { AlwaysPlayingVideo } from "@/components/always-playing-video";
import { ArrowLink } from "@/components/ui/arrow-link";

export function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.94]);
  const mediaRadius = useTransform(scrollYProgress, [0, 0.85], ["0px", "28px"]);
  const contentY = useTransform(scrollYProgress, [0, 0.72], [0, -34]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.66], [1, 0.18]);
  const shadeOpacity = useTransform(scrollYProgress, [0, 0.8], [0.2, 0.72]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[var(--obsidian)]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(201,168,102,.16),transparent_30rem),linear-gradient(90deg,#080806_8%,rgba(8,8,6,.98)_43%,rgba(8,8,6,.64)_74%,rgba(8,8,6,.22))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,6,.1),rgba(8,8,6,.04)_55%,#080806)]" />

      <motion.div
        style={reduceMotion ? undefined : { scale: mediaScale, borderRadius: mediaRadius }}
        className="premium-media-frame absolute inset-0 overflow-hidden lg:inset-y-[6.25rem] lg:right-[2.75vw] lg:left-auto lg:w-[50vw]"
      >
        {reduceMotion ? (
          <Image
            src="/media/hero-rolls-royce.jpg"
            alt="A freshly detailed Rolls-Royce Spectre"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover object-center"
          />
        ) : (
          <AlwaysPlayingVideo
            src="/media/video/hero-rolls-royce.mp4"
            preload="auto"
            poster="/media/hero-rolls-royce.jpg"
            aria-label="Rolls-Royce Spectre detailing process and finished vehicle"
            className="pointer-events-none h-full w-full object-cover object-center"
          />
        )}
        <motion.div
          style={reduceMotion ? undefined : { opacity: shadeOpacity }}
          className="absolute inset-0 bg-[var(--obsidian)] lg:bg-black/15"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,6,.08)_0%,rgba(8,8,6,.16)_32%,rgba(8,8,6,.82)_82%,#080806_100%)] lg:bg-[linear-gradient(180deg,transparent_48%,rgba(8,8,6,.74))]" />
        <div className="absolute right-5 bottom-5 hidden items-center gap-2 rounded-full border border-[rgba(225,195,126,.36)] bg-black/50 px-3 py-2 text-[0.58rem] font-semibold tracking-[0.13em] text-white/78 uppercase backdrop-blur md:flex">
          <span className="size-1.5 animate-pulse rounded-full bg-[var(--gold-bright)] shadow-[0_0_12px_rgba(225,195,126,.8)]" />
          Rolls-Royce Spectre · Maintenance clean
        </div>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="site-shell relative z-10 flex min-h-[100svh] items-end pb-24 pt-32 md:items-center md:pb-12 lg:pointer-events-none"
      >
        <div className="max-w-[56rem] lg:w-[62%]">
          <p className="eyebrow">DR Detailing · Stoke-on-Trent</p>
          <h1 id="hero-title" className="display-xl mt-7 max-w-[8.4ch] text-pretty">
            A <span className="text-gold">showroom finish,</span> brought to you.
          </h1>
          <p className="text-readable mt-7 max-w-xl text-base leading-7 md:text-lg md:leading-8">
            Mobile detailing, paint refinement and ceramic coatings for cars that
            deserve a more considered finish.
          </p>
          <div className="pointer-events-auto mt-9 grid gap-3 sm:flex sm:flex-wrap">
            <ArrowLink href="/contact">Request a quote</ArrowLink>
            <ArrowLink href="/gallery" variant="outline">
              View transformations
            </ArrowLink>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[0.58rem] font-semibold tracking-[0.14em] text-[var(--gold-bright)] uppercase md:flex">
        <ArrowDown className="size-3.5" />
        Scroll to discover
      </div>
    </section>
  );
}
