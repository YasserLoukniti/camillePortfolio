import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

/** Le visuel grandit légèrement en entrant dans l'écran. */
export function ScaleIn({ children, from = 0.9 }: { children: ReactNode; from?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);

  return (
    <motion.div ref={ref} style={reduce ? { position: 'relative' } : { position: 'relative', scale, transformOrigin: '50% 0%' }}>
      {children}
    </motion.div>
  );
}
