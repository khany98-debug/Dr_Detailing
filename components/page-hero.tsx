import Image from "next/image";

import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  size?: "default" | "large";
};

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  size = "default",
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex overflow-hidden bg-[var(--obsidian)] pt-[var(--header-height)]",
        size === "large" ? "min-h-[88svh]" : "min-h-[72svh]",
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover object-center"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(8,8,6,.98)_0%,rgba(8,8,6,.86)_48%,rgba(8,8,6,.3)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_22%,rgba(201,168,102,.12),transparent_28rem),linear-gradient(180deg,rgba(8,8,6,.1),rgba(8,8,6,.12)_50%,#080806)]" />
      <div className="site-shell flex flex-1 items-end py-16 md:items-center md:py-24">
        <div className="max-w-5xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-lg mt-8 max-w-[11ch] text-pretty">{title}</h1>
          <p className="text-readable mt-8 max-w-2xl text-base leading-8 md:text-lg">
            {intro}
          </p>
        </div>
      </div>
    </section>
  );
}
