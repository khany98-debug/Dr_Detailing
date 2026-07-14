export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  sourceUrl: string;
};

/**
 * TODO(content): Add only reviews supplied or explicitly approved by the
 * business, with the reviewer's display name and a stable source URL. Social
 * captions written by DR Detailing are not customer testimonials, so they are
 * intentionally not repurposed here.
 */
export const testimonials: Testimonial[] = [];
