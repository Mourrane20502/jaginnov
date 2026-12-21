import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from '@/components/ui/Logo';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { completeIntro, markIntroSeen, shouldShowPreloader } from '@/lib/intro';

const HOLD_MS = 850;
const CURTAIN_S = 0.55;

export default function Preloader() {
  const [visible, setVisible] = useState(shouldShowPreloader);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!visible) return;
    markIntroSeen();
    const timer = window.setTimeout(() => setVisible(false), reduced ? 300 : HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [visible, reduced]);

  return (
    <AnimatePresence onExitComplete={completeIntro}>
      {visible ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ocean-900"
          exit={reduced ? { opacity: 0 } : { y: '-100%' }}
          transition={{ duration: reduced ? 0.3 : CURTAIN_S, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center gap-5"
          >
            <Logo tone="light" className="scale-[1.6]" />
            <motion.span
              className="mt-4 block h-0.5 w-32 origin-left rounded-full bg-gradient-to-r from-ocean-400 to-sun-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
