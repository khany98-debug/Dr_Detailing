import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "light" | "outline" | "text";
  className?: string;
  external?: boolean;
};

export function ArrowLink({
  href,
  children,
  variant = "light",
  className,
  external = false,
}: ArrowLinkProps) {
  const styles = {
    light:
      "bg-[#f4f5f2] text-[#07090a] hover:bg-white border border-[#f4f5f2]",
    outline:
      "border border-white/25 text-white hover:border-white/55 hover:bg-white/5",
    text: "text-white border-b border-white/25 rounded-none px-0 py-2 hover:border-white",
  };

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 text-[0.72rem] font-bold tracking-[0.11em] uppercase transition-colors duration-300",
        styles[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
