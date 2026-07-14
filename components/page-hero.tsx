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
        "relative isolate flex overflow-hidden bg-[#07090a] pt-[var(--header-height)]",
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
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(7,9,10,.98)_0%,rgba(7,9,10,.86)_48%,rgba(7,9,10,.26)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,9,10,.12),rgba(7,9,10,.1)_50%,#07090a)]" />
      <div className="site-shell flex flex-1 items-end py-16 md:items-center md:py-24">
        <div className="max-w-5xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-lg mt-8 max-w-[11ch] text-pretty">{title}</h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/62 md:text-lg">
            {intro}
          </p>
        </div>
      </div>
    </section>
  );
}
