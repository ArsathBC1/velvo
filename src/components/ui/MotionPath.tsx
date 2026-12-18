import { motion } from 'framer-motion';

/** A self-drawing SVG path. `pathLength` is valid on motion.path at runtime
 *  but conflicts with strict SVG prop typing, so the cast is confined here. */
export default function MotionPath({
  d,
  duration = 1.2,
  delay = 0,
  draw = true,
  ...rest
}: {
  d: string;
  duration?: number;
  delay?: number;
  draw?: boolean;
} & Record<string, unknown>) {
  const Path = motion.path as unknown as (p: Record<string, unknown>) => JSX.Element;
  return (
    <Path
      d={d}
      initial={{ pathLength: draw ? 0 : 1 }}
      animate={{ pathLength: 1 }}
      transition={{ duration, delay }}
      {...rest}
    />
  );
}
