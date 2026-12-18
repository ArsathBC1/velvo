import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Small circle cursor that grows over interactive elements. Desktop only. */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;
    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      setHovering(Boolean(el.closest('a, button, [data-cursor="hover"], img')));
    };
    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [reduced, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border border-walnut mix-blend-multiply"
      style={{ x: sx, y: sy }}
      animate={{
        width: hovering ? 56 : 14,
        height: hovering ? 56 : 14,
        marginLeft: hovering ? -28 : -7,
        marginTop: hovering ? -28 : -7,
        backgroundColor: hovering ? 'rgba(184,146,90,0.15)' : 'rgba(59,47,39,0.9)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    />
  );
}
