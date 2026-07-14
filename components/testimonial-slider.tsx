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
        <figure key={`${testimonial.name}-${testimonial.quote}`} className="border border-white/12 p-8">
          <blockquote className="font-display text-2xl leading-snug tracking-[-0.03em]">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="mt-7 text-[0.62rem] font-bold tracking-[0.13em] text-white/58 uppercase">
            {testimonial.name}
            {testimonial.detail ? ` · ${testimonial.detail}` : ""}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
