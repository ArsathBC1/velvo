// Options for the "Build Your Dream Sofa" configurator.
// All of this is intended to become admin-editable Firestore content later.
import { categories, fabrics } from './mock';

export interface ShapeOption {
  id: string;
  name: string;
  image: string;
  blurb: string;
}

export interface SizeOption {
  id: string;
  name: string;
  detail: string;
}

export interface LegOption {
  id: string;
  name: string;
  colour: string;
}

export interface ThemeOption {
  id: string;
  name: string;
  tint: string; // overlay wash applied to the preview
  blurb: string;
}

// Shapes drawn from the category list (skip the "Custom" catch-all — this IS custom).
export const shapeOptions: ShapeOption[] = categories
  .filter((c) => c.slug !== 'custom')
  .map((c) => ({ id: c.slug, name: c.name, image: c.image, blurb: c.blurb }));

export const sizeOptions: SizeOption[] = [
  { id: 'compact', name: 'Compact', detail: 'Up to 2 seats · small rooms' },
  { id: 'standard', name: 'Standard', detail: '3 seats · most living rooms' },
  { id: 'large', name: 'Large', detail: '4–5 seats · open-plan spaces' },
  { id: 'grand', name: 'Grand', detail: '6+ seats · statement pieces' },
  { id: 'exact', name: 'Made to measure', detail: "I'll share exact dimensions" },
];

export const legOptions: LegOption[] = [
  { id: 'oak', name: 'Natural Oak', colour: '#c9a876' },
  { id: 'walnut', name: 'Walnut', colour: '#5b3d2a' },
  { id: 'black', name: 'Black Metal', colour: '#2a2522' },
  { id: 'brass', name: 'Brushed Brass', colour: '#b8925a' },
  { id: 'white', name: 'Tapered White', colour: '#efe9df' },
];

export const themeOptions: ThemeOption[] = [
  { id: 'modern', name: 'Modern', tint: 'rgba(42,37,34,0.10)', blurb: 'Clean lines, muted tones' },
  { id: 'royal', name: 'Royal', tint: 'rgba(90,40,30,0.16)', blurb: 'Rich, opulent, tufted' },
  { id: 'boho', name: 'Boho', tint: 'rgba(184,146,90,0.16)', blurb: 'Warm, textured, relaxed' },
  { id: 'minimal', name: 'Minimal', tint: 'rgba(231,220,200,0.18)', blurb: 'Light, airy, restrained' },
  { id: 'scandinavian', name: 'Scandinavian', tint: 'rgba(196,177,154,0.14)', blurb: 'Pale woods, soft neutrals' },
];

export { fabrics };
