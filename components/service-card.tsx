import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";

type ServiceCardProps = {
  index: number;
  title: string;
  label: string;
  description: string;
  image: string;
  href: string;
};

export function ServiceCard({
  index,
  title,
  label,
  description,
  image,
  href,
}: ServiceCardProps) {
  return (
    <Reveal className="group border-t border-white/12 last:border-b">
      <Link
        href={href}
        className="grid min-h-[34rem] items-stretch gap-8 py-8 lg:min-h-[31rem] lg:grid-cols-[0.9fr_1.1fr] lg:py-10"
      >
        <div className="flex flex-col justify-between py-2 lg:py-6">
          <div className="flex items-center justify-between">
            <span className="text-[0.64rem] font-bold tracking-[0.15em] text-white/58 uppercase">
              0{index}
            </span>
            <ArrowUpRight className="size-5 text-white/60 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>
          <div className="mt-16">
            <span className="text-[0.66rem] font-bold tracking-[0.16em] text-white/58 uppercase">
              {label}
            </span>
            <h3 className="font-display mt-5 text-[clamp(3.2rem,7vw,7rem)] leading-[0.86] font-medium tracking-[-0.06em]">
              {title}
            </h3>
            <p className="mt-7 max-w-lg text-sm leading-7 text-white/55 md:text-base">
              {description}
            </p>
          </div>
        </div>
        <div className="specular relative min-h-72 overflow-hidden rounded-[0.4rem] bg-[#131719] lg:min-h-full">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        </div>
      </Link>
    </Reveal>
  );
}
