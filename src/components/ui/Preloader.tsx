import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** A single self-drawing SVG path. `pathLength` is valid on motion.path at
 *  runtime but conflicts with strict SVG prop typing, so props are passed via
 *  a cast confined to this helper. */
function DrawPath({
  d,
  reduced,
  duration,
  delay = 0,
}: {
  d: string;
  reduced: boolean;
  duration: number;
  delay?: number;
}) {
  const props = {
    d,
    initial: { pathLength: reduced ? 1 : 0 },
    animate: { pathLength: 1 },
    transition: { duration, delay },
  } as const;
  const MotionPath = motion.path as unknown as (p: Record<string, unknown>) => JSX.Element;
  return <MotionPath {...props} />;
}

/** Brand preloader — a sofa outline draws itself, then the curtain lifts. */
export default function Preloader() {
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduced ? 300 : 2200);
    return () => clearTimeout(t);
  }, [reduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg width="140" height="90" viewBox="0 0 160 100" fill="none" aria-hidden>
            <g stroke="#3B2F27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <DrawPath d="M28 52c0-10 5-15 15-15h74c10 0 15 5 15 15" reduced={reduced} duration={1.4} />
              <DrawPath d="M22 56c7 0 10 4 10 12v18h96V68c0-8 3-12 10-12" reduced={reduced} duration={1.6} delay={0.1} />
              <DrawPath d="M40 86v8M120 86v8" reduced={reduced} duration={1.8} delay={0.3} />
            </g>
          </svg>
          <motion.span
            className="mt-5 font-display text-2xl tracking-[0.35em] text-walnut"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduced ? 0 : 1.2, duration: 0.6 }}
          >
            VELVO
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
