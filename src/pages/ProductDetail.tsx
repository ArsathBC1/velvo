import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import ProductGallery from '@/components/collections/ProductGallery';
import ProductCard from '@/components/collections/ProductCard';
import EnquiryDrawer from '@/components/ui/EnquiryDrawer';
import Placeholder from '@/pages/Placeholder';
import { useContent } from '@/content/ContentContext';
import { cldUrl } from '@/lib/cloudinary';

export default function ProductDetail() {
  const { products, categories, settings } = useContent();
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug && p.visible);
  const [variantId, setVariantId] = useState(product?.variants[0]?.id);
  const [enquire, setEnquire] = useState(false);

  if (!product) {
    return <Placeholder title="Design not found" note="This design may have been renamed or hidden. Browse the full collection instead." />;
  }

  const category = categories.find((c) => c.slug === product.categorySlug);
  const related = products.filter((p) => p.visible && p.id !== product.id && p.categorySlug === product.categorySlug).slice(0, 3);
  const fallbackRelated = related.length ? related : products.filter((p) => p.visible && p.id !== product.id).slice(0, 3);

  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    `Hi ${settings.brandName}, I'd like to enquire about "${product.title}".`,
  )}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((i) => cldUrl(i, { width: 1200 })),
    brand: { '@type': 'Brand', name: settings.brandName },
    category: category?.name,
    offers: { '@type': 'Offer', availability: 'https://schema.org/MadeToOrder', priceCurrency: 'INR', price: '0' },
  };

  return (
    <>
      <Seo title={product.title} description={product.description} image={cldUrl(product.images[0], { width: 1200 })} type="product" jsonLd={jsonLd} />

      {/* Breadcrumb */}
      <div className="container-luxe pt-20 md:pt-24">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-walnut/50">
          <Link to="/" className="link-draw">Home</Link><span>/</span>
          <Link to="/collections" className="link-draw">Collections</Link><span>/</span>
          <Link to={`/collections?category=${product.categorySlug}`} className="link-draw">{category?.name}</Link><span>/</span>
          <span className="text-walnut/80">{product.title}</span>
        </nav>
      </div>

      {/* Main */}
      <section className="container-luxe grid gap-12 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <Reveal direction="right">
          <ProductGallery product={product} activeVariantId={variantId} onVariantChange={setVariantId} />
        </Reveal>

        <Reveal direction="left">
          <span className="eyebrow">{product.style} · {product.shape}</span>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] text-walnut sm:text-6xl">{product.title}</h1>

          <div className="mt-5 flex items-center gap-4">
            <span className="rounded-full bg-sand/60 px-4 py-1.5 text-sm font-medium text-walnut">Price on request</span>
            <span className="text-sm text-walnut/55">Made to order · {product.seating}-seat</span>
          </div>

          <p className="mt-6 max-w-lg leading-relaxed text-walnut/70">{product.description}</p>

          {/* Sizes */}
          <Spec title="Available sizes">
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <span key={s} className="rounded-xl2 border border-walnut/15 px-3.5 py-2 text-sm text-walnut/80">{s}</span>
              ))}
            </div>
          </Spec>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Spec title="Dimensions"><p className="text-sm text-walnut/75">{product.dimensions}</p></Spec>
            <Spec title="Tags">
              <div className="flex flex-wrap gap-2">
                {product.tags.map((t) => <span key={t} className="text-sm text-gold">#{t}</span>)}
              </div>
            </Spec>
          </div>

          <Spec title="Materials & construction">
            <ul className="space-y-1.5">
              {product.materials.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm text-walnut/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />{m}
                </li>
              ))}
            </ul>
          </Spec>

          {/* Customisation note */}
          <div className="mt-8 rounded-xl3 bg-sand/40 p-5">
            <p className="font-display text-xl text-walnut">Make it yours</p>
            <p className="mt-1.5 text-sm text-walnut/65">
              Change the size, fabric, colour, legs and finish — or send your own reference. We build each sofa to order.
            </p>
            <Link to="/customize" className="link-draw mt-3 inline-block text-sm font-semibold text-gold">
              Open the configurator →
            </Link>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.button
              onClick={() => setEnquire(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-cursor="hover"
              className="btn btn-primary"
            >
              Enquire for this design
            </motion.button>
            <a href={wa} target="_blank" rel="noreferrer" className="btn btn-ghost" data-cursor="hover">
              WhatsApp us
            </a>
          </div>
        </Reveal>
      </section>

      {/* Related */}
      {fallbackRelated.length > 0 && (
        <section className="container-luxe border-t border-walnut/10 py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-3xl text-walnut sm:text-4xl">You may also like</h2>
            <Link to="/collections" className="link-draw hidden text-sm text-walnut/60 sm:block">View all →</Link>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}

      <EnquiryDrawer open={enquire} onClose={() => setEnquire(false)} designReference={product.title} sofaType={product.shape} />
    </>
  );
}

function Spec({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-walnut/60">{title}</h3>
      {children}
    </div>
  );
}
