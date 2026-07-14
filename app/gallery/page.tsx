import { CTASection } from "@/components/cta-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/page-hero";
import { ReelWall } from "@/components/reel-wall";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Detailing Gallery",
  description:
    "Explore real DR Detailing work across deep cleans, paint refinement, ceramic protection and maintenance in Stoke-on-Trent.",
  path: "/gallery",
  image: "/media/gallery/rolls-spectre-rear.jpg",
  imageAlt: "Black Rolls-Royce Spectre after a DR Detailing maintenance clean",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="The portfolio"
        title="Proof, in every reflection."
        intro="A curated edit of real DR Detailing work, linked back to the original posts and organised by the outcome delivered."
        image="/media/gallery/rolls-spectre-rear.jpg"
        imageAlt="Black Rolls-Royce Spectre during a DR Detailing maintenance clean"
        size="large"
      />

      <section className="section-pad">
        <div className="site-shell">
          <Reveal className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading eyebrow="Selected work" title="Real cars. Verified services." />
            <p className="max-w-2xl text-base leading-8 text-white/52 lg:justify-self-end">
              Every vehicle and service label below comes from DR Detailing&apos;s own
              original post, keeping the process and finish connected to the work that
              was documented.
            </p>
          </Reveal>
          <GalleryGrid />
        </div>
      </section>

      <section className="section-pad border-y border-white/10 bg-[#0a0d0f]">
        <div className="site-shell">
          <Reveal>
            <SectionHeading
              eyebrow="In motion"
              title="See the process unfold."
              body="Authorised social-media videos, stripped of platform audio and served locally. Select a film to play it."
            />
          </Reveal>
          <div className="mt-14">
            <ReelWall />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
