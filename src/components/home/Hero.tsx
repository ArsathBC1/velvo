import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SmartImage from '@/components/ui/SmartImage';
import MagneticButton from '@/components/ui/MagneticButton';
import { useContent } from '@/content/ContentContext';

export default function Hero() {
  const { hero } = useContent();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % hero.slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const words = hero.headline.split(' ');

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {/* Slow-zoom slider */}
      {hero.slides.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-luxe ${i === active ? 'opacity-100' : 'opacity-0'}`}
        >
          <SmartImage
            src={s.src}
            alt={s.alt}
            width={1920}
            priority={i === 0}
            sizes="100vw"
            className={`h-full w-full object-cover ${i === active ? 'animate-slow-zoom' : ''}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-charcoal/30" />

      <div className="container-luxe relative flex h-full flex-col justify-end pb-24 sm:justify-center sm:pb-0">
        <motion.p
          className="eyebrow mb-5 text-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
        >
          Made-to-order · Handcrafted in India
        </motion.p>

        <h1 className="max-w-4xl font-display text-5xl leading-[1.02] text-ivory sm:text-7xl lg:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 2.3 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.9 }}
        >
          {hero.subtext}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8 }}
        >
          <MagneticButton to={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </MagneticButton>
          <MagneticButton to={hero.secondaryCta.href} variant="ghost" className="!border-ivory/40 !text-ivory hover:!bg-ivory/10">
            {hero.secondaryCta.label}
          </MagneticButton>
        </motion.div>

        {/* Slide dots */}
        <div className="mt-12 flex gap-2">
          {hero.slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1 rounded-full transition-all duration-500 ${i === active ? 'w-10 bg-gold' : 'w-4 bg-ivory/40'}`}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/70 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6 }}
      >
        <span className="text-[10px] uppercase tracking-wider2">Scroll</span>
        <motion.span
          className="h-8 w-px bg-ivory/40"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  );
}
