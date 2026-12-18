import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import * as mock from '@/data/mock';
import { listDocs, getDoc } from '@/lib/store';
import type {
  SiteSettings, HeroContent, Category, Product, Fabric,
  PortfolioProject, Testimonial, HowStep, Counter,
} from '@/data/types';

interface Catalogue { id: string; title: string; pdfUrl: string; pages: string[] }

export interface Content {
  settings: SiteSettings;
  hero: HeroContent;
  categories: Category[];
  products: Product[];
  fabrics: Fabric[];
  portfolio: PortfolioProject[];
  testimonials: Testimonial[];
  howSteps: HowStep[];
  catalogue: Catalogue;
  // Not yet in the admin schema — served from static content for now.
  counters: Counter[];
  instagramStrip: string[];
  craftImages: typeof mock.craftImages;
  about: typeof mock.about;
  loaded: boolean;
}

// Seeded with the mock content so the site renders instantly, then replaced
// with live store/Firestore data on mount (and again whenever admin edits land
// via a window "velvo:content-changed" event).
const initial: Content = {
  settings: mock.settings,
  hero: mock.hero,
  categories: mock.categories,
  products: mock.products,
  fabrics: mock.fabrics,
  portfolio: mock.portfolio,
  testimonials: mock.testimonials,
  howSteps: mock.howSteps,
  catalogue: { id: 'main', title: 'VELVO Catalogue', pdfUrl: '', pages: [] },
  counters: mock.counters,
  instagramStrip: mock.instagramStrip,
  craftImages: mock.craftImages,
  about: mock.about,
  loaded: false,
};

const Ctx = createContext<Content>(initial);

function orNull<T>(rows: T[], fallback: T[]): T[] {
  return rows.length ? rows : fallback;
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(initial);

  const load = async () => {
    const [settings, hero, categories, products, fabrics, portfolio, testimonials, howSteps, catalogue] =
      await Promise.all([
        getDoc('settings', 'main'),
        getDoc('hero', 'main'),
        listDocs('categories'),
        listDocs('products'),
        listDocs('fabrics'),
        listDocs('portfolio'),
        listDocs('testimonials'),
        listDocs('howSteps'),
        getDoc('catalogue', 'main'),
      ]);

    setContent((prev) => ({
      ...prev,
      settings: (settings as unknown as SiteSettings) ?? mock.settings,
      hero: (hero as unknown as HeroContent) ?? mock.hero,
      categories: orNull(categories as unknown as Category[], mock.categories),
      products: orNull(products as unknown as Product[], mock.products),
      fabrics: orNull(fabrics as unknown as Fabric[], mock.fabrics),
      portfolio: orNull(portfolio as unknown as PortfolioProject[], mock.portfolio),
      testimonials: orNull(testimonials as unknown as Testimonial[], mock.testimonials),
      howSteps: orNull(howSteps as unknown as HowStep[], mock.howSteps),
      catalogue: (catalogue as unknown as Catalogue) ?? prev.catalogue,
      loaded: true,
    }));
  };

  useEffect(() => {
    load();
    const onChange = () => load();
    window.addEventListener('velvo:content-changed', onChange);
    return () => window.removeEventListener('velvo:content-changed', onChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

export function useContent(): Content {
  return useContext(Ctx);
}

/** Visible products only, respecting the admin show/hide toggle. */
export function visibleProducts(products: Product[]): Product[] {
  return products.filter((p) => p.visible !== false);
}
