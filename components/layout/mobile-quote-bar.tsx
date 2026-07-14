import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function MobileQuoteBar() {
  return (
    <div
      data-mobile-quote-bar
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#07090a]/94 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
    >
      <Link
        href="/contact"
        className="flex min-h-12 items-center justify-between rounded-full bg-white px-5 text-[0.72rem] font-bold tracking-[0.12em] text-black uppercase"
      >
        Tell us about your car
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
