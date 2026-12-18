import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cldUrl } from '@/lib/cloudinary';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Product } from '@/data/types';

interface Props {
  product: Product;
  activeVariantId?: string;
  onVariantChange: (id: string) => void;
}

/** Main viewer with cursor-follow zoom + crossfade when the image changes
 *  (via thumbnail or fabric swatch). */
export default function ProductGallery({ product, activeVariantId, onVariantChange }: Props) {
  const reduced = useReducedMotion();
  const activeVariant = product.variants.find((v) => v.id === activeVariantId);

  // The gallery strip: the selected variant image first, then product images.
  const images = [activeVariant?.image ?? product.images[0], ...product.images].filter(
    (src, i, arr) => arr.indexOf(src) === i,
  );
  const [active, setActive] = useState(images[0]);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });
  const frameRef = useRef<HTMLDivElement>(null);

  const current = active;

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    setZoom({ on: true, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const pickVariant = (id: string, image: string) => {
    onVariantChange(id);
    setActive(image);
  };

  return (
    <div>
      <div
        ref={frameRef}
        className="relative aspect-[4/3] overflow-hidden rounded-xl3 bg-sand/40 shadow-soft"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
        data-cursor="hover"
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={current}
            src={cldUrl(current, { width: 1200 })}
            alt={product.title}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 ease-out"
            style={{
              transform: zoom.on ? 'scale(1.9)' : 'scale(1)',
              transformOrigin: `${zoom.x}% ${zoom.y}%`,
            }}
          />
        </AnimatePresence>
        {!reduced && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ivory/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-walnut">
            Hover to zoom
          </span>
        )}
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3">
        {images.map((src) => (
          <button
            key={src}
            onClick={() => setActive(src)}
            data-cursor="hover"
            className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl2 ring-2 transition-all ${
              active === src ? 'ring-gold' : 'ring-transparent hover:ring-walnut/20'
            }`}
          >
            <img src={cldUrl(src, { width: 240 })} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Fabric swatch switcher */}
      <div className="mt-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-walnut/60">
          Fabric & colour{activeVariant ? <span className="text-walnut"> — {activeVariant.name}</span> : ''}
        </p>
        <div className="flex flex-wrap gap-3">
          {product.variants.map((v) => (
            <button
              key={v.id}
              onClick={() => pickVariant(v.id, v.image)}
              data-cursor="hover"
              title={v.name}
              aria-label={v.name}
              className={`relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-ivory transition-all ${
                activeVariantId === v.id ? 'ring-gold' : 'ring-walnut/15 hover:ring-walnut/40'
              }`}
              style={{ backgroundImage: `url("${v.swatch}")`, backgroundSize: 'cover' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
