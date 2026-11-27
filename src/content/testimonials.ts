export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  detail: string;
  sourceUrl?: string;
};

export const testimonials: Testimonial[] = [];
