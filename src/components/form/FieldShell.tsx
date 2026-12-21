import { AnimatePresence, motion, useAnimate } from 'framer-motion';
import { useEffect, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/format';

interface FieldShellProps {
  errorId: string;
  error?: string;
  shakeSignal: number;
  className?: string;
  children: ReactNode;
}

/** Enveloppe commune : secoue le champ quand une erreur est signalée et affiche le message associé. */
export default function FieldShell({ errorId, error, shakeSignal, className, children }: FieldShellProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!error || shakeSignal === 0 || reduced || !scope.current) return;
    animate(scope.current, { x: [0, -9, 9, -6, 6, -3, 0] }, { duration: 0.45, ease: 'easeInOut' });
    // L'animation ne doit se rejouer qu'à chaque nouvelle tentative d'envoi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shakeSignal]);

  return (
    <div className={cn('relative', className)}>
      <div ref={scope}>{children}</div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            id={errorId}
            key={error}
            className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
