import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</span>
      <h2 className="font-display mt-7 text-[clamp(2.8rem,6.4vw,6.6rem)] leading-[0.92] font-medium tracking-[-0.055em] text-pretty">
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-7 max-w-2xl text-base leading-7 text-white/55 md:text-lg md:leading-8",
            align === "center" && "mx-auto",
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
