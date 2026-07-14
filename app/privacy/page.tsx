import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description: "How DR Detailing handles information submitted through this website.",
  path: "/privacy",
  image: "/media/gallery/rolls-spectre-detail.jpg",
  imageAlt: "Close interior detail of a Rolls-Royce Spectre",
});

const sections = [
  {
    title: "Who is responsible",
    body: (
      <p>
        DR Detailing is responsible for information submitted through this website. Until
        an approved privacy email is added, privacy requests can be made through the official{" "}
        <Link
          href={siteConfig.instagram}
          target="_blank"
          rel="noreferrer"
          className="text-white underline decoration-white/35 underline-offset-4"
        >
          Instagram account
        </Link>
        .
      </p>
    ),
  },
  {
    title: "Information collected",
    body: (
      <p>
        The quote form asks for your name, phone number, email address, postcode or area,
        vehicle, service of interest, preferred date and message. The current photo control
        is disabled and does not upload files. Please do not include sensitive
        personal information in the message field.
      </p>
    ),
  },
  {
    title: "Why it is used",
    body: (
      <p>
        Enquiry information is used to understand your request, prepare or discuss a quote,
        contact you and, where you choose to book, manage the requested service. This is
        processing needed to take steps at your request before a contract and to perform any
        resulting booking. Records may also be kept where required for legal or accounting
        obligations.
      </p>
    ),
  },
  {
    title: "Who receives it",
    body: (
      <p>
        Information is not sold. It may be handled by the website host, the secure form or
        enquiry-delivery provider configured for launch, and professional advisers where
        necessary. These providers should receive only what they need to deliver their
        service.
      </p>
    ),
  },
  {
    title: "How long it is kept",
    body: (
      <p>
        Enquiry information is kept only for as long as reasonably needed to respond, manage
        a resulting booking, resolve a query and meet applicable legal or accounting duties.
        Records that are no longer needed should be securely deleted.
      </p>
    ),
  },
  {
    title: "Your choices and rights",
    body: (
      <div className="grid gap-4">
        <p>
          Depending on the circumstances, you may ask for access to your information, for
          inaccurate information to be corrected, or for processing to be erased, restricted
          or objected to. You may also complain to the UK Information Commissioner.
        </p>
        <Link
          href="https://ico.org.uk/make-a-complaint/data-protection-complaints/data-protection-complaints/"
          target="_blank"
          rel="noreferrer"
          className="w-fit text-white underline decoration-white/35 underline-offset-4"
        >
          Visit the ICO complaints guidance
        </Link>
      </div>
    ),
  },
  {
    title: "Cookies and social links",
    body: (
      <p>
        No analytics or advertising cookies are configured in this build. Gallery images and
        videos are served locally. If you follow a link to Instagram, TikTok, Facebook or
        YouTube, that platform handles your visit under its own privacy terms.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Clear about your information."
        intro="What the website asks for, why it is needed and the choices available to you."
        image="/media/gallery/rolls-spectre-detail.jpg"
        imageAlt="Close interior detail of a Rolls-Royce Spectre"
      />

      <section className="section-pad">
        <div className="site-shell grid gap-px overflow-hidden border border-[rgba(201,168,102,.2)] bg-[rgba(201,168,102,.16)] lg:grid-cols-2">
          {sections.map((section) => (
            <article key={section.title} className="premium-surface p-7 md:p-10">
              <h2 className="font-display text-2xl font-medium tracking-[-0.035em]">
                {section.title}
              </h2>
              <div className="text-readable mt-5 text-sm leading-7">{section.body}</div>
            </article>
          ))}
          <article className="premium-surface p-7 md:p-10">
            <h2 className="font-display text-2xl font-medium tracking-[-0.035em]">
              Last updated
            </h2>
            <p className="text-readable mt-5 text-sm leading-7">14 July 2026</p>
          </article>
        </div>
      </section>
    </>
  );
}
