type Testimonial = {
  quote: string;
  name: string;
  detail?: string;
};

export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {testimonials.map((testimonial) => (
        <figure key={`${testimonial.name}-${testimonial.quote}`} className="premium-surface border border-[rgba(201,168,102,.2)] p-8">
          <blockquote className="font-display text-2xl leading-snug tracking-[-0.03em]">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="mt-7 text-[0.66rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
            {testimonial.name}
            {testimonial.detail ? ` · ${testimonial.detail}` : ""}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
