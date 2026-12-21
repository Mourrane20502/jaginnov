import type { ReactNode } from 'react';
import Reveal from '@/components/ui/Reveal';
import { cn } from '@/lib/format';

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const onDark = tone === 'dark';
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto text-center', 'max-w-2xl', className)}>
      {eyebrow ? <p className={onDark ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p> : null}
      <h2 id={id} className={cn('mt-3 text-h2', onDark && 'text-white')}>
        {title}
      </h2>
      {intro ? <p className={cn('mt-4 text-lead', onDark ? 'text-ocean-100' : 'text-ink-600')}>{intro}</p> : null}
    </Reveal>
  );
}
