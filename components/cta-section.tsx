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
    <section className="relative isolate overflow-hidden border-y border-white/10 bg-[#0b0e10]">
      <Image
        src="/media/gallery/aston-front-three-quarter.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center opacity-35 grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#07090a_0%,rgba(7,9,10,.92)_48%,rgba(7,9,10,.48))]" />
      <div className="site-shell flex min-h-[38rem] items-center py-20">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display-lg mt-8 max-w-[10ch]">{title}</h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/58">{body}</p>
          <ArrowLink href="/contact" className="mt-9">
            Request a quote
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
