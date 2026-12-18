import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';
import SmartImage from '@/components/ui/SmartImage';
import { useContent } from '@/content/ContentContext';

export default function EnquiryCTA() {
  const { hero } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="relative isolate overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -z-10 h-[130%] will-change-transform">
        <SmartImage src={hero.slides[0].src} alt="VELVO sofa" width={1920} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-charcoal/70" />

      <div className="container-luxe flex flex-col items-center py-28 text-center text-ivory md:py-36">
        <span className="eyebrow text-gold">Your design. Our craftsmanship.</span>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] sm:text-6xl">
          Let's build the sofa you've been picturing.
        </h2>
        <p className="mt-6 max-w-xl text-ivory/80">
          Tell us your space, your fabric and your theme — we'll craft it to order and install it in your home.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <MagneticButton to="/contact" variant="primary" className="!bg-gold !text-walnut hover:!bg-gold/90">
            Send an Enquiry
          </MagneticButton>
          <MagneticButton to="/customize" variant="ghost" className="!border-ivory/40 !text-ivory hover:!bg-ivory/10">
            Design Your Sofa
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
