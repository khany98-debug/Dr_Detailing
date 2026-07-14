"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { ArrowLink } from "@/components/ui/arrow-link";

export function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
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

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#07090a]"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 opacity-25">
        <Image
          src="/media/gallery/rolls-spectre-rear.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center grayscale"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07090a_8%,rgba(7,9,10,.96)_42%,rgba(7,9,10,.52)_73%,rgba(7,9,10,.15))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,10,.2),rgba(7,9,10,.05)_55%,#07090a)]" />

      <motion.div
        style={reduceMotion ? undefined : { scale: mediaScale, borderRadius: mediaRadius }}
        className="absolute inset-0 overflow-hidden lg:inset-y-[5.8rem] lg:right-[2.5vw] lg:left-auto lg:w-[46vw] lg:border lg:border-white/10"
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
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/hero-rolls-royce.jpg"
            aria-label="Rolls-Royce Spectre detailing process and finished vehicle"
            onPause={() => setPaused(true)}
            onPlay={() => setPaused(false)}
            className="h-full w-full object-cover object-center"
          >
            <source src="/media/video/hero-rolls-royce.mp4" type="video/mp4" />
          </video>
        )}
        <motion.div
          style={reduceMotion ? undefined : { opacity: shadeOpacity }}
          className="absolute inset-0 bg-[#07090a] lg:bg-black/20"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,10,.82),rgba(7,9,10,.08)_70%)] lg:bg-[linear-gradient(180deg,transparent_50%,rgba(7,9,10,.7))]" />
        {!reduceMotion && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? "Play hero video" : "Pause hero video"}
            className="absolute top-[calc(var(--header-height)+1rem)] right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 text-[0.6rem] font-bold tracking-[0.12em] text-white uppercase backdrop-blur-sm transition-colors hover:border-white/55 lg:top-4"
          >
            {paused ? <Play className="size-3.5 fill-white" /> : <Pause className="size-3.5" />}
            {paused ? "Play film" : "Pause film"}
          </button>
        )}
        <div className="absolute right-5 bottom-5 hidden items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-[0.58rem] font-semibold tracking-[0.13em] text-white/70 uppercase backdrop-blur md:flex">
          <span className="size-1.5 animate-pulse rounded-full bg-white" />
          Rolls-Royce Spectre · Maintenance clean
        </div>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="site-shell relative z-10 flex min-h-[100svh] items-end pb-24 pt-32 md:items-center md:pb-12 lg:pointer-events-none"
      >
        <div className="max-w-[56rem] lg:w-[62%]">
          <p className="eyebrow text-white/62">DR Detailing · Stoke-on-Trent</p>
          <h1 id="hero-title" className="display-xl mt-7 max-w-[8.4ch] text-pretty">
            A showroom finish, brought to you.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/66 md:text-lg md:leading-8">
            Mobile detailing, paint refinement and ceramic coatings for cars that
            deserve a more considered finish.
          </p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-3">
            <ArrowLink href="/contact">Request a quote</ArrowLink>
            <ArrowLink href="/gallery" variant="outline">
              View transformations
            </ArrowLink>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[0.58rem] font-semibold tracking-[0.14em] text-white/58 uppercase md:flex">
        <ArrowDown className="size-3.5" />
        Scroll to discover
      </div>
    </section>
  );
}
