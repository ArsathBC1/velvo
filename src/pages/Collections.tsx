import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import ProductCard from '@/components/collections/ProductCard';
import { useContent } from '@/content/ContentContext';
import type { Product } from '@/data/types';

const STYLES: Product['style'][] = ['Modern', 'Classic', 'Minimal', 'Luxury'];

export default function Collections() {
  const { products, categories } = useContent();
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [style, setStyle] = useState('all');
  const [shape, setShape] = useState('all');

  useEffect(() => {
    setCategory(params.get('category') || 'all');
  }, [params]);

  const shapes = useMemo(() => Array.from(new Set(products.map((p) => p.shape))), []);

  const visible = products.filter((p) => p.visible);
  const filtered = visible.filter(
    (p) =>
      (category === 'all' || p.categorySlug === category) &&
      (style === 'all' || p.style === style) &&
      (shape === 'all' || p.shape === shape),
  );

  const setCat = (slug: string) => {
    setCategory(slug);
    const next = new URLSearchParams(params);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setParams(next, { replace: true });
  };

  const reset = () => {
    setCat('all');
    setStyle('all');
    setShape('all');
  };

  const anyActive = category !== 'all' || style !== 'all' || shape !== 'all';

  return (
    <>
      <Seo title="Collections" description="Browse VELVO's made-to-order sofa collections — filter by category, shape, seating and style." />

      {/* Page header */}
      <section className="container-luxe pb-10 pt-20 md:pt-28">
        <Reveal>
          <span className="eyebrow">Our collections</span>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.03] text-walnut sm:text-6xl">
            Designs to start from — or reinvent.
          </h1>
          <p className="mt-5 max-w-xl text-walnut/65">
            Every piece here is made to order. Change the size, fabric, colour and finish, or send us
            your own design entirely. Prices are shared on request.
          </p>
        </Reveal>
      </section>

      {/* Filters */}
      <section className="sticky top-[57px] z-30 border-y border-walnut/10 bg-ivory/90 backdrop-blur-md">
        <div className="container-luxe flex flex-col gap-3 py-4">
          <FilterRow label="Category">
            <Chip group="cat" active={category === 'all'} onClick={() => setCat('all')}>All</Chip>
            {categories.map((c) => (
              <Chip group="cat" key={c.id} active={category === c.slug} onClick={() => setCat(c.slug)}>{c.name}</Chip>
            ))}
          </FilterRow>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <FilterRow label="Style">
              <Chip group="style" active={style === 'all'} onClick={() => setStyle('all')}>All</Chip>
              {STYLES.map((s) => (
                <Chip group="style" key={s} active={style === s} onClick={() => setStyle(s)}>{s}</Chip>
              ))}
            </FilterRow>
            <FilterRow label="Shape">
              <Chip group="shape" active={shape === 'all'} onClick={() => setShape('all')}>All</Chip>
              {shapes.map((s) => (
                <Chip group="shape" key={s} active={shape === s} onClick={() => setShape(s)}>{s}</Chip>
              ))}
            </FilterRow>
            {anyActive && (
              <button onClick={reset} className="text-xs font-semibold uppercase tracking-wider text-gold link-draw">
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="container-luxe py-12 md:py-16">
        <motion.p layout className="mb-8 text-sm text-walnut/55">
          {filtered.length} {filtered.length === 1 ? 'design' : 'designs'}
        </motion.p>

        <LayoutGroup>
          <motion.div layout className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-walnut">Nothing matches those filters yet.</p>
            <button onClick={reset} className="btn btn-ghost mt-6" data-cursor="hover">Clear filters</button>
          </div>
        )}
      </section>
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 overflow-x-auto">
      <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-walnut/45">{label}</span>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}

function Chip({ group, active, onClick, children }: { group: string; active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      data-cursor="hover"
      className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${
        active ? 'text-ivory' : 'text-walnut/70 hover:text-walnut'
      }`}
    >
      {active && (
        <motion.span
          layoutId={`chip-${group}`}
          className="absolute inset-0 -z-10 rounded-full bg-walnut"
          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
        />
      )}
      {children}
    </button>
  );
}
