import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";

type CTASectionProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
};

export function CTASection({
  eyebrow = "Your car, considered",
  title = "Tell us what your car needs.",
  body = "Share the vehicle, the finish you want and where you are in Stoke-on-Trent. We’ll help you choose the right next step.",
}: CTASectionProps) {
  return (
    <section className="relative isolate overflow-hidden border-y border-[rgba(201,168,102,.2)] bg-[#0d0c09]">
      <Image
        src="/media/gallery/aston-front-three-quarter.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_35%,rgba(201,168,102,.16),transparent_22rem),linear-gradient(90deg,#080806_0%,rgba(8,8,6,.94)_48%,rgba(8,8,6,.5))]" />
      <div className="site-shell flex min-h-[38rem] items-center py-20">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display-lg mt-8 max-w-[10ch]">{title}</h2>
          <p className="text-readable mt-7 max-w-xl text-base leading-8">{body}</p>
          <ArrowLink href="/contact" className="mt-9">
            Request a quote
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
