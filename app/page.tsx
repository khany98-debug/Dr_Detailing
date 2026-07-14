import Image from "next/image";
import Link from "next/link";

import { CaseStudyCard } from "@/components/case-study-card";
import { CTASection } from "@/components/cta-section";
import { FAQList } from "@/components/faq-list";
import { HeroVideo } from "@/components/hero-video";
import { Reveal } from "@/components/motion/reveal";
import { ProcessTimeline } from "@/components/process-timeline";
import { ProofStrip } from "@/components/proof-strip";
import { ReelWall } from "@/components/reel-wall";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { ArrowLink } from "@/components/ui/arrow-link";
import { homeFaqs } from "@/content/faqs";
import { caseStudies } from "@/content/gallery";
import { testimonials } from "@/content/testimonials";

export default function HomePage() {
  const featured = [
    caseStudies.find((item) => item.slug === "rolls-royce-spectre-maintenance-clean"),
    caseStudies.find((item) => item.slug === "bmw-machine-polish-ceramic-coat"),
    caseStudies.find((item) => item.slug === "defender-110-deep-clean"),
  ].filter((item): item is (typeof caseStudies)[number] => Boolean(item));

  return (
    <>
      <HeroVideo />
      <ProofStrip />

      <section className="section-pad overflow-hidden">
        <div className="site-shell grid items-center gap-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-24">
          <Reveal>
            <span className="eyebrow">The difference is in the preparation</span>
            <h2 className="display-lg mt-8 max-w-[9ch]">Gloss is the result.</h2>
            <p className="text-readable mt-8 max-w-xl text-base leading-8">
              A strong finish starts before the last wipe. DR Detailing brings the
              process to you—cleaning, refining and protecting with the same calm
              attention at every stage.
            </p>
            <ArrowLink href="/about" variant="text" className="mt-8">
              Why DR Detailing
            </ArrowLink>
          </Reveal>
          <Reveal delay={0.08} className="premium-media-frame relative min-h-[34rem] overflow-hidden rounded-[0.5rem]">
            <Image
              src="/media/gallery/bmw-x6m-grille.jpg"
              alt="Reflections across a freshly detailed blue BMW X6M"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </Reveal>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Signature services"
              title="Restore. Refine. Protect."
              body="Start with the outcome you want. The exact service is then shaped around your vehicle, its condition and how you use it."
            />
          </Reveal>
          <div className="mt-16">
            <ServiceCard
              index={1}
              label="Inside and out"
              title="Restore"
              description="Mobile detailing and interior deep-clean work for a vehicle that needs more than a quick wash."
              image="/media/gallery/defender-cabin.jpg"
              href="/services/mobile-detailing"
            />
            <ServiceCard
              index={2}
              label="Clarity and depth"
              title="Refine"
              description="Paint enhancement, machine polishing and correction focused on restoring a clearer, deeper finish."
              image="/media/gallery/machine-polish-bmw-05.jpg"
              href="/services/paint-correction"
            />
            <ServiceCard
              index={3}
              label="Finish with purpose"
              title="Protect"
              description="Wax, ceramic coatings and regular care that help preserve the finish and simplify upkeep."
              image="/media/gallery/audi-rs3-front.jpg"
              href="/services/ceramic-coatings"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Selected work"
              title="Transformations with a story."
              body="Real vehicles, real services and the original social posts behind every feature."
            />
            <ArrowLink href="/gallery" variant="outline" className="shrink-0">
              Explore the gallery
            </ArrowLink>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {featured.map((study, index) => (
              <Reveal key={study.slug} delay={index * 0.06}>
                <CaseStudyCard
                  slug={study.slug}
                  title={study.title}
                  vehicle={study.vehicle}
                  service={study.service}
                  image={study.heroImage}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-surface border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid min-h-[44rem] items-stretch lg:grid-cols-2">
          <Reveal className="relative min-h-[32rem] overflow-hidden border-x border-[rgba(201,168,102,.18)] lg:min-h-full">
            <Image
              src="/media/gallery/rolls-spectre-process.jpg"
              alt="DR Detailing working on a Rolls-Royce Spectre at the client's location"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </Reveal>
          <div className="flex items-center px-0 py-20 lg:px-20 lg:py-28">
            <Reveal>
              <span className="eyebrow">Premium care, where you are</span>
              <h2 className="font-display mt-8 max-w-[10ch] text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.9] font-medium tracking-[-0.055em]">
                Without giving up your day.
              </h2>
              <p className="text-readable mt-8 max-w-xl text-base leading-8">
                The mobile format is part of the service, not a compromise. Share your
                vehicle and Stoke-on-Trent location, then agree the scope before the
                appointment.
              </p>
              <ArrowLink href="/services/mobile-detailing" variant="text" className="mt-8">
                Explore mobile detailing
              </ArrowLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="editorial-light section-pad border-y border-[rgba(121,92,47,.22)]">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="A considered process"
              title="The finish begins with a plan."
              body="The exact steps vary by service and vehicle. The principle stays the same: understand, prepare, refine and protect."
            />
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal className="premium-media-frame relative aspect-[4/5] overflow-hidden rounded-[0.5rem] lg:aspect-[5/4]">
            <Image
              src="/media/gallery/rolls-spectre-rear.jpg"
              alt="Black Rolls-Royce Spectre during a DR Detailing maintenance clean"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <span className="eyebrow">Maintain the standard</span>
            <h2 className="font-display mt-8 text-[clamp(3rem,6vw,6rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              Keep the finish consistent.
            </h2>
            <p className="text-readable mt-8 max-w-lg text-base leading-8">
              Maintenance details give vehicles already under regular care the
              attention they need between deeper services. Visits can be arranged at
              intervals of up to four weeks for suitable vehicles.
            </p>
            <ArrowLink href="/services/maintenance" className="mt-9">
              View maintenance care
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      <section className="section-pad overflow-hidden">
        <div className="site-shell">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="From the feed"
              title="The process, in motion."
              body="A curated edit of authorised DR Detailing videos from TikTok, served locally for a faster, cleaner experience."
            />
            <Link
              href="https://www.tiktok.com/@drdetailing_"
              target="_blank"
              rel="noreferrer"
              className="text-[0.68rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase underline decoration-[rgba(225,195,126,.42)] underline-offset-8 transition-colors hover:text-white"
            >
              Follow on TikTok
            </Link>
          </Reveal>
          <div className="mt-14">
            <ReelWall />
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section-pad border-t border-[rgba(201,168,102,.18)]">
          <div className="site-shell">
            <SectionHeading eyebrow="Client words" title="The standard, confirmed." />
            <div className="mt-14">
              <TestimonialSlider testimonials={testimonials} />
            </div>
          </div>
        </section>
      )}

      <section className="premium-surface section-pad border-t border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <Reveal>
            <SectionHeading
              eyebrow="Questions, answered"
              title="Before you book."
              body="Clear scope, realistic expectations and the details worth knowing before you book."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FAQList faqs={homeFaqs} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
