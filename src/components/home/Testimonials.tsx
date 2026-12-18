import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SmartImage from '@/components/ui/SmartImage';
import { useContent } from '@/content/ContentContext';

export default function Testimonials() {
  const { testimonials } = useContent();
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((p) => (p + d + testimonials.length) % testimonials.length);

  return (
    <section className="bg-walnut py-24 text-ivory md:py-32">
      <div className="container-luxe grid items-center gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl3 shadow-soft">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              <SmartImage src={t.photo} alt={`${t.name}'s home`} width={900} className="h-full w-full object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div>
          <span className="eyebrow text-gold">Happy homes</span>
          <div className="mt-6 min-h-[12rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-4 text-gold">{'★'.repeat(t.rating)}</div>
                <blockquote className="font-display text-2xl leading-snug text-ivory sm:text-3xl">
                  “{t.review}”
                </blockquote>
                <p className="mt-5 text-sm text-ivory/70">
                  {t.name} — {t.city}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex gap-3">
            <button onClick={() => go(-1)} data-cursor="hover" aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10">←</button>
            <button onClick={() => go(1)} data-cursor="hover" aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 hover:bg-ivory/10">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
