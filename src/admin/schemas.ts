import type { FieldDef } from './fields';
import type { DocData } from '@/lib/store';

export interface CollectionConfig {
  name: string;
  label: string;
  singleton?: boolean;
  titleKey: string;
  subtitleKey?: string;
  imageKey?: string;
  reorderable?: boolean;
  fields: FieldDef[];
  defaults: () => DocData;
}

const id = () => crypto.randomUUID();

export const COLLECTIONS: CollectionConfig[] = [
  {
    name: 'settings', label: 'Site Settings', singleton: true, titleKey: 'brandName',
    fields: [
      { key: 'brandName', label: 'Brand name', type: 'text' },
      { key: 'tagline', label: 'Tagline', type: 'text' },
      { key: 'announcement', label: 'Announcement bar', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'whatsapp', label: 'WhatsApp number', type: 'text', help: 'Digits only, with country code, e.g. 919000000000' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'address', label: 'Address', type: 'textarea' },
      { key: 'mapLink', label: 'Google Maps link', type: 'text' },
      { key: 'workingHours', label: 'Working hours', type: 'text' },
      { key: 'footerText', label: 'Footer text', type: 'textarea' },
    ],
    defaults: () => ({ id: 'main' }),
  },
  {
    name: 'hero', label: 'Hero', singleton: true, titleKey: 'headline',
    fields: [
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtext', label: 'Sub-text', type: 'textarea' },
    ],
    defaults: () => ({ id: 'main' }),
  },
  {
    name: 'categories', label: 'Categories', titleKey: 'name', subtitleKey: 'blurb', imageKey: 'image', reorderable: true,
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'slug', label: 'Slug', type: 'text', help: 'URL part, e.g. l-shape' },
      { key: 'blurb', label: 'Blurb', type: 'text' },
      { key: 'image', label: 'Cover image', type: 'image' },
      { key: 'order', label: 'Order', type: 'number' },
    ],
    defaults: () => ({ id: id(), name: '', slug: '', blurb: '', image: '', order: 99 }),
  },
  {
    name: 'products', label: 'Products / Designs', titleKey: 'title', subtitleKey: 'shape', imageKey: 'images',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'slug', label: 'Slug', type: 'text' },
      { key: 'categorySlug', label: 'Category slug', type: 'text' },
      { key: 'style', label: 'Style', type: 'select', options: ['Modern', 'Classic', 'Minimal', 'Luxury'] },
      { key: 'shape', label: 'Shape', type: 'text' },
      { key: 'seating', label: 'Seating', type: 'number' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'images', label: 'Images', type: 'images' },
      { key: 'variants', label: 'Fabric / colour variants', type: 'variants' },
      { key: 'sizes', label: 'Available sizes', type: 'list' },
      { key: 'dimensions', label: 'Dimensions', type: 'text' },
      { key: 'materials', label: 'Materials', type: 'list' },
      { key: 'tags', label: 'Tags', type: 'tags' },
      { key: 'featured', label: 'Featured', type: 'boolean' },
      { key: 'visible', label: 'Visible on site', type: 'boolean' },
    ],
    defaults: () => ({ id: id(), title: '', slug: '', categorySlug: '', style: 'Modern', shape: '', seating: 3, description: '', images: [], variants: [], sizes: [], dimensions: '', materials: [], tags: [], featured: false, visible: true }),
  },
  {
    name: 'fabrics', label: 'Fabrics & Materials', titleKey: 'name', subtitleKey: 'type',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'type', label: 'Type', type: 'text' },
      { key: 'swatch', label: 'Swatch image / colour', type: 'image' },
      { key: 'colours', label: 'Colours', type: 'colors' },
    ],
    defaults: () => ({ id: id(), name: '', type: '', swatch: '', colours: [] }),
  },
  {
    name: 'portfolio', label: 'Portfolio Projects', titleKey: 'title', subtitleKey: 'city', imageKey: 'after',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'theme', label: 'Theme', type: 'select', options: ['Modern', 'Royal', 'Boho', 'Minimal', 'Scandinavian'] },
      { key: 'before', label: 'Before image', type: 'image' },
      { key: 'after', label: 'After image', type: 'image' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
    defaults: () => ({ id: id(), title: '', city: '', theme: 'Modern', before: '', after: '', description: '' }),
  },
  {
    name: 'testimonials', label: 'Testimonials', titleKey: 'name', subtitleKey: 'city', imageKey: 'photo',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'photo', label: 'Photo', type: 'image' },
      { key: 'rating', label: 'Rating (1–5)', type: 'number' },
      { key: 'review', label: 'Review', type: 'textarea' },
    ],
    defaults: () => ({ id: id(), name: '', city: '', photo: '', rating: 5, review: '' }),
  },
  {
    name: 'howSteps', label: '“How it works” Steps', titleKey: 'title', reorderable: true,
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'text', label: 'Text', type: 'textarea' },
    ],
    defaults: () => ({ id: id(), title: '', text: '' }),
  },
  {
    name: 'catalogue', label: 'Catalogue', singleton: true, titleKey: 'title',
    fields: [
      { key: 'title', label: 'Catalogue title', type: 'text' },
      { key: 'pdfUrl', label: 'PDF URL', type: 'text', help: 'Upload the PDF to Cloudinary and paste its URL' },
      { key: 'pages', label: 'Flipbook page images', type: 'images' },
    ],
    defaults: () => ({ id: 'main', title: '', pdfUrl: '', pages: [] }),
  },
];

export const byName = (name: string) => COLLECTIONS.find((c) => c.name === name);
