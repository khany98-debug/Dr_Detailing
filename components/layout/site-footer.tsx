import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050708] pb-24 md:pb-0">
      <div className="site-shell grid gap-14 py-16 md:grid-cols-[1.3fr_0.7fr_0.7fr] md:py-20">
        <div>
          <BrandMark />
          <p className="mt-7 max-w-sm text-sm leading-7 text-white/50">
            Premium mobile detailing, paint refinement and protective care in
            Stoke-on-Trent.
          </p>
        </div>

        <div>
          <p className="text-[0.66rem] font-bold tracking-[0.15em] text-white/58 uppercase">
            Explore
          </p>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link className="transition-colors hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.66rem] font-bold tracking-[0.15em] text-white/58 uppercase">
            Follow the work
          </p>
          <ul className="mt-5 grid gap-3 text-sm text-white/65">
            {[
              ["Instagram", siteConfig.instagram],
              ["TikTok", siteConfig.tiktok],
              ["Facebook", siteConfig.facebook],
              ["YouTube", siteConfig.youtube],
            ].map(([label, href]) => (
              <li key={label}>
                <Link
                  className="group inline-flex items-center gap-2 transition-colors hover:text-white"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {label}
                  <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-shell flex flex-col gap-4 border-t border-white/10 py-6 text-[0.65rem] leading-5 tracking-[0.08em] text-white/55 uppercase sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DR Detailing. Stoke-on-Trent.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
          <Link className="transition-colors hover:text-white" href="/privacy">
            Privacy
          </Link>
          <p>Real work. Real vehicles.</p>
        </div>
      </div>
    </footer>
  );
}
