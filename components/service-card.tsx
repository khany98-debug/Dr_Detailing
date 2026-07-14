import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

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
    <Reveal className="group border-t border-[rgba(201,168,102,.2)] last:border-b last:border-[rgba(201,168,102,.2)]">
      <Link
        href={href}
        className="grid items-stretch gap-8 py-8 lg:min-h-[31rem] lg:grid-cols-[0.9fr_1.1fr] lg:py-10"
      >
        <div className={cn("flex flex-col justify-between py-2 lg:py-6", index === 2 && "lg:order-2 lg:pl-12")}>
          <div className="flex items-center justify-between">
            <span className="text-[0.68rem] font-bold tracking-[0.15em] text-[var(--gold-bright)] uppercase">
              0{index}
            </span>
            <ArrowUpRight className="size-5 text-[var(--gold-bright)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>
          <div className="mt-10 lg:mt-16">
            <span className="text-[0.68rem] font-bold tracking-[0.16em] text-[var(--gold-bright)] uppercase">
              {label}
            </span>
            <h3 className="font-display mt-5 text-[clamp(3.2rem,7vw,7rem)] leading-[0.86] font-medium tracking-[-0.06em]">
              {title}
            </h3>
            <p className="text-readable mt-7 max-w-lg text-sm leading-7 md:text-base">
              {description}
            </p>
            <span className="mt-7 inline-flex border-b border-[rgba(225,195,126,.42)] pb-2 text-[0.65rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase lg:hidden">
              Explore service
            </span>
          </div>
        </div>
        <div className={cn("specular premium-media-frame relative min-h-64 overflow-hidden rounded-[0.5rem] bg-[#13110d] lg:min-h-full", index === 2 && "lg:order-1")}>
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
