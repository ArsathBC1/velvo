import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';
import { craftImages } from '@/data/mock';

export default function BrandIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="container-luxe grid items-center gap-12 py-24 md:grid-cols-2 md:py-32">
      <Reveal direction="right">
        <span className="eyebrow">Crafted by manufacturers</span>
        <h2 className="mt-5 font-display text-4xl leading-[1.08] text-walnut sm:text-5xl">
          Crafted by manufacturers,<br />now made for your home.
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-walnut/70">
          For over two decades we built sofas for India's finest dealers. Today we bring that
          same workshop — the kiln-dried frames, the hand-cut foam, the careful stitching —
          directly to you. No showroom markups, no compromises. Just a sofa made to order,
          made to last.
        </p>
        <div className="mt-8 flex items-center gap-6">
          <span className="font-display text-5xl text-gold">22+</span>
          <p className="max-w-[12rem] text-sm text-walnut/60">years at the workbench, now at your service.</p>
        </div>
      </Reveal>

      <Reveal direction="left" className="relative">
        <div className="relative overflow-hidden rounded-xl3 shadow-soft">
          <motion.div style={{ y }} className="will-change-transform">
            <SmartImage src={craftImages.fabric} alt="Upholstery fabric detail" width={900} className="aspect-[4/5] w-full object-cover" />
          </motion.div>
        </div>
        <div className="absolute -bottom-6 -left-6 hidden rounded-xl2 bg-ivory p-5 shadow-card sm:block">
          <p className="font-display text-2xl text-walnut">Made to order</p>
          <p className="text-xs uppercase tracking-wider text-walnut/50">made to last</p>
        </div>
      </Reveal>
    </section>
  );
}
