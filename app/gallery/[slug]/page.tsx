import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CTASection } from "@/components/cta-section";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArrowLink } from "@/components/ui/arrow-link";
import { caseStudies, getCaseStudyBySlug } from "@/content/gallery";
import { createPageMetadata } from "@/lib/metadata";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return createPageMetadata({
    title: `${study.vehicle} — ${study.service}`,
    description: study.summary,
    path: `/gallery/${study.slug}`,
    image: study.heroImage,
    imageAlt: `${study.vehicle} after ${study.service.toLowerCase()}`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${study.vehicle} · ${study.service}`}
        title={study.title}
        intro={study.summary}
        image={study.heroImage}
        imageAlt={`${study.vehicle} after ${study.service.toLowerCase()}`}
        size="large"
      />

      <section className="section-pad">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-28">
          <Reveal>
            <p className="eyebrow">The job</p>
            <h2 className="font-display mt-8 text-[clamp(2.8rem,5.5vw,5.8rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              A documented finish, with the original post linked below.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xl leading-9 text-white/82 md:text-2xl md:leading-10">
              {study.summary}
            </p>
            <dl className="mt-10 grid border-t border-[rgba(201,168,102,.2)] sm:grid-cols-2">
              <div className="border-b border-[rgba(201,168,102,.18)] py-6 sm:border-r sm:pr-6">
                <dt className="text-[0.66rem] font-bold tracking-[0.14em] text-[var(--gold-bright)] uppercase">
                  Vehicle
                </dt>
                <dd className="font-display mt-3 text-2xl tracking-[-0.03em]">{study.vehicle}</dd>
              </div>
              <div className="border-b border-[rgba(201,168,102,.18)] py-6 sm:pl-6">
                <dt className="text-[0.66rem] font-bold tracking-[0.14em] text-[var(--gold-bright)] uppercase">
                  Verified service
                </dt>
                <dd className="font-display mt-3 text-2xl tracking-[-0.03em]">{study.service}</dd>
              </div>
            </dl>
            <ul className="mt-8 grid gap-3">
              {study.outcomes.map((outcome) => (
                <li key={outcome} className="text-readable flex items-center gap-3 text-sm">
                  <span className="size-1.5 rounded-full bg-[var(--gold-bright)]" />
                  {outcome}
                </li>
              ))}
            </ul>
            <Link
              href={study.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 border-b border-[rgba(225,195,126,.42)] pb-2 text-[0.66rem] font-bold tracking-[0.12em] text-[var(--gold-bright)] uppercase transition-colors hover:border-[var(--gold-bright)] hover:text-white"
            >
              View the original post <ExternalLink className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="premium-surface section-pad border-y border-[rgba(201,168,102,.18)]">
        <div className="site-shell">
          <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="The edit" title="Every angle that matters." />
            <ArrowLink href="/gallery" variant="outline" className="shrink-0">
              Back to gallery
            </ArrowLink>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {study.images.map((image, index) => (
              <Reveal
                key={image}
                delay={(index % 2) * 0.06}
                className={`relative overflow-hidden rounded-[0.35rem] ${
                  index % 3 === 0 ? "aspect-[4/5] md:row-span-2" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={image}
                  alt={`${study.vehicle} ${study.service.toLowerCase()}, image ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your vehicle next"
        title="What should the next finish feel like?"
        body="Share your vehicle, its current condition and the outcome you want. DR Detailing can then confirm the right scope."
      />
    </>
  );
}
