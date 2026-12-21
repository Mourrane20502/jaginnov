import { motion } from 'framer-motion';
import { Suspense, type ReactNode } from 'react';
import ScrollToTop from '@/components/layout/ScrollToTop';
import SectionFallback from '@/components/ui/SectionFallback';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export default function PageTransition({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const offset = reduced ? 0 : 24;

  return (
    <motion.div
      initial={{ opacity: 0, y: offset }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <ScrollToTop />
      <Suspense fallback={<SectionFallback minHeight={720} />}>{children}</Suspense>
    </motion.div>
  );
}
