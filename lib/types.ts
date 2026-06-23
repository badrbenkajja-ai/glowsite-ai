export type SalonStyle = "luxury" | "modern" | "boho" | "classic";

export interface SalonInput {
  name: string;
  city: string;
  services: string[];
  style: SalonStyle;
}

export interface HeroOutput {
  headline: string;
  subheadline: string;
  tagline: string;
}

export interface ServiceItem {
  name: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CTAOutput {
  headline: string;
  buttonText: string;
}

export interface SEOOutput {
  title: string;
  description: string;
}

export interface GeneratedOutput {
  hero: HeroOutput;
  about: string;
  services: ServiceItem[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  cta: CTAOutput;
  seo: SEOOutput;
}
