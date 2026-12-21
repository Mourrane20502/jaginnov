import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import Breadcrumb, { type Crumb } from '@/components/ui/Breadcrumb';
import Waves from '@/components/ui/Waves';

interface PageHeroProps {
  title: string;
  intro?: ReactNode;
  breadcrumb: Crumb[];
}

export default function PageHero({ title, intro, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ocean-900 via-ocean-800 to-ocean-700 pb-28 pt-32 text-white md:pb-36 md:pt-40">
      <div className="grain-overlay" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-ocean-500/30 blur-3xl"
      />
      <div aria-hidden="true" className="absolute -bottom-16 left-10 h-72 w-72 rounded-full bg-sun-500/10 blur-3xl" />
      <div className="container-content relative">
        <Breadcrumb items={breadcrumb} />
        <motion.h1
          className="mt-6 text-display text-white"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {intro ? (
          <motion.p
            className="mt-5 max-w-2xl text-lead text-ocean-100"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {intro}
          </motion.p>
        ) : null}
      </div>
      <Waves />
    </section>
  );
}
