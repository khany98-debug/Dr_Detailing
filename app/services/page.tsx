import Image from "next/image";
import Link from "next/link";

import { CTASection } from "@/components/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { ProcessTimeline } from "@/components/process-timeline";
import { SectionHeading } from "@/components/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";
import { services } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Mobile Detailing Services",
  description:
    "Explore DR Detailing's mobile detailing, paint correction, ceramic coating and maintenance services in Stoke-on-Trent.",
  path: "/services",
  image: "/media/gallery/machine-polish-bmw-05.jpg",
  imageAlt: "Refined paintwork on a white BMW after machine polishing",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Care shaped around the finish."
        intro="From a considered reset to paint refinement and long-term protection, start with the result you want—not a generic package name."
        image="/media/gallery/machine-polish-bmw-05.jpg"
        imageAlt="Refined paintwork on a white BMW after machine polishing"
        size="large"
      />

      <section className="section-pad">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Choose your starting point"
              title="Four routes to a better finish."
              body="The final scope is confirmed from your vehicle, its current condition and the outcome you want to achieve."
            />
          </Reveal>

          <div className="mt-16 border-t border-[rgba(201,168,102,.2)]">
            {services.map((service, index) => (
              <Reveal key={service.slug} className="border-b border-[rgba(201,168,102,.18)]">
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid gap-8 py-10 lg:grid-cols-[5rem_0.8fr_1fr] lg:items-center lg:py-12"
                >
                  <span className="text-[0.68rem] font-bold tracking-[0.15em] text-[var(--gold-bright)] uppercase">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.14em] text-[var(--gold-bright)] uppercase">
                      {service.eyebrow}
                    </p>
                    <h2 className="font-display mt-4 text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] font-medium tracking-[-0.05em]">
                      {service.title}
                    </h2>
                    <p className="text-readable mt-5 max-w-lg text-sm leading-7">
                      {service.shortDescription}
                    </p>
                    <span className="mt-7 inline-flex items-center border-b border-[rgba(225,195,126,.42)] pb-2 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--gold-bright)] uppercase transition-colors group-hover:border-[var(--gold-bright)]">
                      Explore service
                    </span>
                  </div>
                  <div className="premium-media-frame relative aspect-[16/10] overflow-hidden rounded-[0.5rem] bg-[#13110d]">
                    <Image
                      src={service.heroImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Not sure where to begin?"
              title="Start with the condition, not the package."
              body="Send a few clear photos, your vehicle details and what you would like to improve. DR Detailing can then confirm the suitable scope."
            />
            <ArrowLink href="/contact" className="shrink-0">
              Request guidance
            </ArrowLink>
          </Reveal>
          <ProcessTimeline />
        </div>
      </section>

      <CTASection />
    </>
  );
}
