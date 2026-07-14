import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function MobileQuoteBar() {
  return (
    <div
      data-mobile-quote-bar
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(201,168,102,.2)] bg-[#080806]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
    >
      <Link
        href="/contact"
        className="gold-button flex min-h-12 items-center justify-between rounded-full px-5 text-[0.72rem] font-bold tracking-[0.12em] uppercase"
      >
        Tell us about your car
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
