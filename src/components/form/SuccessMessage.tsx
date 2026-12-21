import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { fr } from '@/content/fr';

interface SuccessMessageProps {
  message: string;
  onReset: () => void;
}

export default function SuccessMessage({ message, onReset }: SuccessMessageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="flex flex-col items-center py-10 text-center"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      role="status"
    >
      <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden="true">
        <motion.circle
          cx="48"
          cy="48"
          r="44"
          fill="none"
          stroke="#1A7F8E"
          strokeWidth="4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <motion.path
          d="M30 50 L43 63 L67 36"
          fill="none"
          stroke="#F2A541"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, delay: 0.5, ease: 'easeOut' }}
        />
      </svg>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 text-h3 outline-none">
        {fr.form.successTitle}
      </h3>
      <p className="mt-3 max-w-md text-ink-600">{message}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 rounded-full border border-ocean-900 px-6 py-3 font-semibold text-ocean-900 transition-colors hover:bg-ocean-900 hover:text-white"
      >
        {fr.form.sendAnother}
      </button>
    </motion.div>
  );
}
