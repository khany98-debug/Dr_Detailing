import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandMarkProps = {
  compact?: boolean;
  className?: string;
};

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label="DR Detailing home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="relative size-10 overflow-hidden rounded-full border border-[rgba(225,195,126,.42)] bg-[#2b2724] shadow-[0_0_22px_rgba(201,168,102,.1)] md:size-11">
        <Image
          src="/media/brand/dr-detailing-avatar.jpg"
          alt=""
          fill
          priority
          sizes="44px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="font-display block text-[0.96rem] font-semibold tracking-[-0.025em]">
            DR DETAILING
          </span>
          <span className="mt-1 block text-[0.58rem] font-semibold tracking-[0.18em] text-[var(--gold-bright)] uppercase">
            Mobile atelier
          </span>
        </span>
      )}
    </Link>
  );
}
