import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type CaseStudyCardProps = {
  slug: string;
  title: string;
  vehicle: string;
  service: string;
  image: string;
  priority?: boolean;
};

export function CaseStudyCard({
  slug,
  title,
  vehicle,
  service,
  image,
  priority = false,
}: CaseStudyCardProps) {
  return (
    <Link href={`/gallery/${slug}`} className="group block">
      <div className="specular relative aspect-[4/5] overflow-hidden rounded-[0.5rem] border border-[rgba(201,168,102,.18)] bg-[#13110d] shadow-[0_18px_50px_rgba(0,0,0,.25)]">
        <Image
          src={image}
          alt={`${vehicle} — ${service}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <span className="absolute top-5 left-5 rounded-full border border-[rgba(225,195,126,.46)] bg-black/45 px-3 py-2 text-[0.62rem] font-semibold tracking-[0.14em] text-[var(--gold-bright)] uppercase backdrop-blur">
          {service}
        </span>
        <ArrowUpRight className="absolute top-5 right-5 size-5 text-[var(--gold-bright)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
          <p className="text-[0.66rem] font-semibold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
            {vehicle}
          </p>
          <h3 className="font-display mt-2 text-3xl leading-none font-medium tracking-[-0.04em]">
            {title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
