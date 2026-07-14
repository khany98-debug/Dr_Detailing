import { Camera, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";

import { FAQList } from "@/components/faq-list";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { SectionHeading } from "@/components/section-heading";
import { homeFaqs } from "@/content/faqs";
import { siteConfig } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Get a Quote",
  description:
    "Tell DR Detailing about your vehicle and request a mobile detailing quote in Stoke-on-Trent.",
  path: "/contact",
  image: "/media/gallery/defender-front.jpg",
  imageAlt: "Defender 110 after a DR Detailing deep clean",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Tell us about your car."
        intro="Share the vehicle, its condition, your Stoke-on-Trent location and the finish you want to achieve."
        image="/media/gallery/defender-front.jpg"
        imageAlt="Defender 110 after a DR Detailing deep clean"
      />

      <section className="section-pad">
        <div className="site-shell grid gap-16 lg:grid-cols-[0.68fr_1.32fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Start the conversation</p>
            <h2 className="font-display mt-8 text-[clamp(3rem,5.5vw,5.7rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              The right quote starts with context.
            </h2>
            <p className="text-readable mt-7 text-sm leading-7">
              Every vehicle and finish is different. Send the details that matter, and
              DR Detailing can confirm the suitable service, scope and quote.
            </p>
            <div className="mt-10 grid gap-3 border-t border-[rgba(201,168,102,.2)] pt-7">
              <div className="flex items-center gap-3 text-sm text-white/72">
                <MapPin className="size-4" />
                Mobile service in Stoke-on-Trent
              </div>
              <Link
                href={siteConfig.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-[0.4rem] border border-[rgba(201,168,102,.2)] p-4 text-sm transition-colors hover:border-[var(--gold-bright)]"
              >
                <span className="flex items-center gap-3">
                  <Camera className="size-4" />
                  @dr_detailing__
                </span>
                <ExternalLink className="size-4 text-[var(--gold-bright)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="premium-surface rounded-[0.5rem] border border-[rgba(201,168,102,.2)] p-6 md:p-10">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <section className="premium-surface section-pad border-t border-[rgba(201,168,102,.18)]">
        <div className="site-shell grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <Reveal>
            <SectionHeading
              eyebrow="Before you send"
              title="Useful answers."
              body="The essentials before requesting a quote."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <FAQList faqs={homeFaqs.slice(0, 5)} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
