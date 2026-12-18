import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import MotionPath from '@/components/ui/MotionPath';
import { useContent } from '@/content/ContentContext';
import { cldUrl } from '@/lib/cloudinary';
import { submitEnquiry } from '@/lib/enquiries';

export default function Catalogue() {
  const { catalogue, products } = useContent();

  // Flipbook pages: use admin-set page images, else fall back to featured
  // product images so the viewer is never empty.
  const pages =
    catalogue.pages && catalogue.pages.length
      ? catalogue.pages
      : products.filter((p) => p.visible !== false).map((p) => p.images[0]).filter(Boolean);

  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [gateOpen, setGateOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const flip = (d: number) => {
    setDir(d);
    setPage((p) => Math.max(0, Math.min(pages.length - 1, p + d)));
  };

  const onGateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await submitEnquiry({
      name: String(fd.get('name') || ''),
      phone: String(fd.get('phone') || ''),
      source: 'Catalogue download',
      message: 'Requested the catalogue PDF.',
    });
    setSent(true);
    // Serve the PDF if one is configured.
    if (catalogue.pdfUrl) window.open(catalogue.pdfUrl, '_blank', 'noopener');
  };

  return (
    <>
      <Seo title="Catalogue" description="Browse the VELVO digital catalogue and download the PDF." />

      <section className="container-luxe pb-8 pt-20 md:pt-28">
        <Reveal>
          <span className="eyebrow">Digital catalogue</span>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.03] text-walnut sm:text-6xl">
            {catalogue.title || 'The VELVO catalogue'}
          </h1>
          <p className="mt-5 max-w-xl text-walnut/65">
            Flip through our designs, then download the full catalogue to share at home.
          </p>
        </Reveal>
      </section>

      {/* Flipbook */}
      <section className="container-luxe pb-10">
        {pages.length === 0 ? (
          <p className="rounded-xl3 border border-dashed border-walnut/20 py-20 text-center text-walnut/50">
            The catalogue is being prepared. Please check back soon.
          </p>
        ) : (
          <div className="mx-auto max-w-3xl">
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl3 bg-sand/40 shadow-soft sm:aspect-[4/3]">
              <AnimatePresence mode="popLayout" custom={dir}>
                <motion.img
                  key={page}
                  src={cldUrl(pages[page], { width: 1200 })}
                  alt={`Catalogue page ${page + 1}`}
                  custom={dir}
                  initial={{ opacity: 0, rotateY: dir * 25, x: dir * 60 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{ opacity: 0, rotateY: dir * -25, x: dir * -60 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ transformStyle: 'preserve-3d' }}
                />
              </AnimatePresence>

              <button onClick={() => flip(-1)} disabled={page === 0} aria-label="Previous page" data-cursor="hover" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/85 text-walnut shadow-card disabled:opacity-30">←</button>
              <button onClick={() => flip(1)} disabled={page === pages.length - 1} aria-label="Next page" data-cursor="hover" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/85 text-walnut shadow-card disabled:opacity-30">→</button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-charcoal/60 px-3 py-1 text-xs text-ivory">{page + 1} / {pages.length}</span>
            </div>

            {/* thumbnails */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {pages.map((src, i) => (
                <button key={i} onClick={() => { setDir(i > page ? 1 : -1); setPage(i); }} data-cursor="hover" className={`h-16 w-14 shrink-0 overflow-hidden rounded-lg ring-2 transition-all ${i === page ? 'ring-gold' : 'ring-transparent hover:ring-walnut/20'}`}>
                  <img src={cldUrl(src, { width: 120 })} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button onClick={() => { setGateOpen(true); setSent(false); }} className="btn btn-primary" data-cursor="hover">Download the PDF</button>
            </div>
          </div>
        )}
      </section>

      {/* Download gate */}
      <AnimatePresence>
        {gateOpen && (
          <>
            <motion.div className="fixed inset-0 z-[85] bg-charcoal/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setGateOpen(false)} />
            <motion.div
              className="fixed left-1/2 top-1/2 z-[86] w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl3 bg-ivory p-7 shadow-soft"
              initial={{ opacity: 0, scale: 0.95, y: '-46%' }}
              animate={{ opacity: 1, scale: 1, y: '-50%' }}
              exit={{ opacity: 0, scale: 0.96 }}
            >
              {sent ? (
                <div className="py-6 text-center">
                  <motion.div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 16 }}>
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><MotionPath d="M4 12l5 5L20 6" delay={0.2} duration={0.5} /></svg>
                  </motion.div>
                  <h3 className="mt-5 font-display text-2xl text-walnut">Enjoy the catalogue</h3>
                  <p className="mt-2 text-sm text-walnut/65">
                    {catalogue.pdfUrl ? 'Your download has opened in a new tab.' : "We've noted your request — the PDF will be emailed to you shortly."}
                  </p>
                  <button onClick={() => setGateOpen(false)} className="btn btn-ghost mt-6" data-cursor="hover">Close</button>
                </div>
              ) : (
                <form onSubmit={onGateSubmit}>
                  <h3 className="font-display text-2xl text-walnut">Download the catalogue</h3>
                  <p className="mt-1.5 text-sm text-walnut/60">Just your name and number, and it's yours.</p>
                  <label className="mt-5 block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Name *</span>
                    <input name="name" required className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold" />
                  </label>
                  <label className="mt-3 block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Phone *</span>
                    <input name="phone" type="tel" required className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold" />
                  </label>
                  <button type="submit" className="btn btn-primary mt-5 w-full" data-cursor="hover">Get the PDF</button>
                  <p className="mt-2 text-center text-xs text-walnut/45">We'll only use this to share the catalogue and follow up.</p>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
