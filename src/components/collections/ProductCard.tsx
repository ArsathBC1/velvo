import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SmartImage from '@/components/ui/SmartImage';
import type { Product } from '@/data/types';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 6) * 0.05 }}
    >
      <Link
        to={`/collections/${product.categorySlug}/${product.slug}`}
        data-cursor="hover"
        className="group block"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl3 bg-sand/40 shadow-card">
          <SmartImage
            src={product.images[0]}
            alt={product.title}
            width={700}
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {product.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-gold/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ivory">
              Featured
            </span>
          )}

          {/* swatch dots */}
          <div className="absolute right-3 top-3 flex gap-1">
            {product.variants.slice(0, 4).map((v) => (
              <span key={v.id} className="h-4 w-4 rounded-full ring-2 ring-ivory/70" style={{ backgroundImage: `url("${v.swatch}")`, backgroundSize: 'cover' }} />
            ))}
          </div>

          <span className="absolute bottom-4 left-4 inline-flex translate-y-3 items-center gap-2 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-walnut opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
            View Design →
          </span>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-3">
          <div>
            <h3 className="font-display text-xl text-walnut">{product.title}</h3>
            <p className="text-xs uppercase tracking-wider text-walnut/50">
              {product.style} · {product.shape} · {product.seating}-seat
            </p>
          </div>
          <span className="shrink-0 text-xs font-medium text-gold">Price on request</span>
        </div>
      </Link>
    </motion.article>
  );
}
