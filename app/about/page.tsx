import Image from "next/image";

import { CTASection } from "@/components/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { ProcessTimeline } from "@/components/process-timeline";
import { SectionHeading } from "@/components/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Why DR Detailing",
  description:
    "Discover DR Detailing's premium mobile approach to vehicle care in Stoke-on-Trent.",
  path: "/about",
  image: "/media/gallery/rolls-spectre-process.jpg",
  imageAlt: "DR Detailing working beside a Rolls-Royce Spectre",
});

const principles = [
  {
    number: "01",
    title: "Start with the vehicle",
    body: "The condition, desired finish and way the car is used should shape the work—not a one-size-fits-all label.",
  },
  {
    number: "02",
    title: "Make the process visible",
    body: "Preparation matters. The portfolio shows both the work in progress and the finished result, linked to the source posts.",
  },
  {
    number: "03",
    title: "Promise only what is known",
    body: "The exact scope, product details and realistic finish are agreed before the booking, so expectations stay clear.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Why DR Detailing"
        title="Premium care. Mobile by design."
        intro="A transformation-led detailing service for Stoke-on-Trent—built around preparation, finish and the convenience of bringing the work to you."
        image="/media/gallery/rolls-spectre-process.jpg"
        imageAlt="DR Detailing specialist working beside a Rolls-Royce Spectre"
        size="large"
      />

      <section className="section-pad">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-28">
          <Reveal>
            <span className="eyebrow">A mobile atelier</span>
            <h2 className="display-lg mt-8 max-w-[9ch]">The standard travels.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xl leading-9 text-white/82 md:text-2xl md:leading-10">
              DR Detailing&apos;s portfolio ranges from daily-driven vehicles to a
              Rolls-Royce Spectre, Lamborghini Urus, Aston Martin and Defender. The
              point is not the badge. It is the same considered approach to the finish.
            </p>
            <p className="text-readable mt-8 max-w-2xl text-base leading-8">
              Services include mobile valeting, polishing, paint
              enhancement, paint correction, wax, ceramic coatings, maintenance and
              interior deep cleans in Stoke-on-Trent. Every additional detail—price,
              radius, product and timescale—is confirmed for the individual booking.
            </p>
            <ArrowLink href="/services" variant="text" className="mt-8">
              Explore the services
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      <section className="premium-surface border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="relative min-h-[42rem] overflow-hidden border-x border-[rgba(201,168,102,.18)]">
            <Image
              src="/media/gallery/rolls-spectre-rear.jpg"
              alt="Black Rolls-Royce Spectre with a reflective finish"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="flex items-center py-20 lg:px-16 lg:py-24">
            <Reveal>
              <p className="eyebrow">Calm confidence</p>
              <h2 className="font-display mt-8 text-[clamp(3rem,6vw,6rem)] leading-[0.9] font-medium tracking-[-0.055em]">
                Let the finish do the talking.
              </h2>
              <p className="text-readable mt-8 text-base leading-8">
                Proof comes from the work itself: real vehicles, a source-linked
                portfolio and a process shaped around the condition of each car.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The working principles"
              title="Simple ideas, held to a high standard."
            />
          </Reveal>
          <div className="mt-16 grid border-t border-[rgba(201,168,102,.2)] lg:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal
                key={principle.number}
                delay={index * 0.06}
                className="border-b border-[rgba(201,168,102,.18)] py-9 pr-8 lg:min-h-80 lg:border-r lg:px-8 lg:first:pl-0"
              >
                <span className="text-[0.66rem] font-bold tracking-[0.14em] text-[var(--gold-bright)]">
                  {principle.number}
                </span>
                <h3 className="font-display mt-16 text-3xl font-medium tracking-[-0.04em]">
                  {principle.title}
                </h3>
                <p className="text-readable mt-5 text-sm leading-7">{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The journey"
              title="Considered from first look to final finish."
            />
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      <CTASection />
    </>
  );
}
