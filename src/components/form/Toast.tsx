import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';

interface ToastProps {
  message: string | null;
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, onClose, duration = 8000 }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [message, onClose, duration]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[75] flex justify-center px-4" aria-live="assertive">
      <AnimatePresence>
        {message ? (
          <motion.div
            role="alert"
            className="pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl bg-ink-900 p-4 pr-3 text-white shadow-card-hover"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600">
              <Icon name="x" size={16} strokeWidth={2.5} />
            </span>
            <p className="flex-1 text-sm leading-relaxed">{message}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label={fr.form.closeToast}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            >
              <Icon name="x" size={18} />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
