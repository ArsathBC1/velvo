// Content types — these mirror the planned Firestore collections so that
// swapping mock data for live Firestore reads later is a drop-in change.

export interface SiteSettings {
  brandName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapLink: string;
  workingHours: string;
  socials: { instagram?: string; facebook?: string; youtube?: string };
  announcement?: string;
  footerText: string;
}

export interface HeroSlide {
  id: string;
  type: 'image' | 'video';
  src: string;
  alt: string;
}

export interface HeroContent {
  slides: HeroSlide[];
  headline: string;
  subtext: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  blurb: string;
  order: number;
}

export interface FabricVariant {
  id: string;
  name: string;
  swatch: string; // small swatch image / colour
  image: string; // sofa shown in this fabric
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  style: 'Modern' | 'Classic' | 'Minimal' | 'Luxury';
  seating: number;
  shape: string;
  description: string;
  images: string[];
  variants: FabricVariant[];
  sizes: string[];
  dimensions: string;
  materials: string[];
  tags: string[];
  featured: boolean;
  visible: boolean;
}

export interface Fabric {
  id: string;
  name: string;
  type: string;
  swatch: string;
  colours: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  city: string;
  theme: 'Modern' | 'Royal' | 'Boho' | 'Minimal' | 'Scandinavian';
  before: string;
  after: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  photo: string;
  rating: number;
  review: string;
}

export interface HowStep {
  id: string;
  title: string;
  text: string;
}

export interface Counter {
  label: string;
  value: number;
  suffix?: string;
}
