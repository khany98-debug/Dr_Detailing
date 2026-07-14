import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CTASection } from "@/components/cta-section";
import { FAQList } from "@/components/faq-list";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";
import { getServiceBySlug, services } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createPageMetadata({
    title: `${service.title} in Stoke-on-Trent`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    imageAlt: `${service.title} by DR Detailing`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((item) => service.related.includes(item.slug));

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        intro={service.shortDescription}
        image={service.heroImage}
        imageAlt={`${service.title} by DR Detailing`}
        size="large"
      />

      <section className="section-pad">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-28">
          <Reveal>
            <p className="eyebrow">The outcome</p>
            <h2 className="font-display mt-8 text-[clamp(2.8rem,5.6vw,5.8rem)] leading-[0.91] font-medium tracking-[-0.055em]">
              Work with a clear purpose.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xl leading-9 text-white/82 md:text-2xl md:leading-10">
              {service.description}
            </p>
            <ul className="mt-10 grid gap-0 border-t border-[rgba(201,168,102,.2)] sm:grid-cols-3">
              {service.outcomes.map((outcome, index) => (
                <li
                  key={outcome}
                  className="text-readable border-b border-[rgba(201,168,102,.18)] py-6 pr-5 text-sm leading-6 sm:border-r sm:pl-5 sm:first:pl-0"
                >
                  <span className="mb-4 block text-[0.64rem] font-bold tracking-[0.14em] text-[var(--gold-bright)]">
                    0{index + 1}
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="What it can include" title="A scope agreed before the booking." />
            <ul className="mt-10 border-t border-[rgba(201,168,102,.2)]">
              {service.includes.map((item, index) => (
                <li key={item} className="text-readable flex gap-4 border-b border-[rgba(201,168,102,.18)] py-5 text-sm leading-7">
                  <span className="text-[0.64rem] text-[var(--gold-bright)]">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading eyebrow="Who it is for" title="Choose it for the right reason." />
            <ul className="mt-10 border-t border-[rgba(201,168,102,.2)]">
              {service.idealFor.map((item, index) => (
                <li key={item} className="text-readable flex gap-4 border-b border-[rgba(201,168,102,.18)] py-5 text-sm leading-7">
                  <span className="text-[0.64rem] text-[var(--gold-bright)]">0{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="From enquiry to finish."
              body="The detail itself is tailored; the journey stays straightforward."
            />
          </Reveal>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[0.5rem] border border-[rgba(201,168,102,.2)] bg-[rgba(201,168,102,.16)] md:grid-cols-2 xl:grid-cols-4">
            {service.process.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 0.06}
                className="premium-surface min-h-72 p-7 md:p-9"
              >
                <span className="text-[0.66rem] font-bold tracking-[0.14em] text-[var(--gold-bright)]">
                  0{index + 1}
                </span>
                <h3 className="font-display mt-14 text-3xl font-medium tracking-[-0.04em]">
                  {step.title}
                </h3>
                <p className="text-readable mt-5 text-sm leading-7">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="From the portfolio" title="The work, up close." />
            <ArrowLink href="/gallery" variant="outline" className="shrink-0">
              View all work
            </ArrowLink>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.gallery.map((image, index) => (
              <Reveal key={image} delay={index * 0.05} className="relative aspect-[4/5] overflow-hidden rounded-[0.35rem]">
                <Image
                  src={image}
                  alt={`${service.title} portfolio image ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="Questions" title={`About ${service.title.toLowerCase()}.`} />
          </Reveal>
          <Reveal delay={0.08}>
            <FAQList faqs={service.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="premium-surface section-pad border-t border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal>
            <SectionHeading eyebrow="Related care" title="Build the right combination." />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-[rgba(201,168,102,.2)] bg-[rgba(201,168,102,.16)] md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group premium-surface flex min-h-64 flex-col justify-between p-7 transition-colors hover:bg-[#17140f]"
              >
                <span className="text-[0.66rem] font-bold tracking-[0.14em] text-[var(--gold-bright)] uppercase">
                  {item.eyebrow}
                </span>
                <div>
                  <h3 className="font-display text-3xl font-medium tracking-[-0.04em]">
                    {item.title}
                  </h3>
                  <p className="text-readable mt-4 text-sm leading-6">{item.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={`Is ${service.title.toLowerCase()} right for your car?`} />
    </>
  );
}
