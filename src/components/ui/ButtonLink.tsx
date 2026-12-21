import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import Icon, { type IconName } from '@/components/ui/Icon';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/lib/format';

type Variant = 'primary' | 'outline-light' | 'outline-dark' | 'ghost-dark';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  magnetic?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  primary: 'bg-sun-500 text-ink-900 shadow-glow-sun hover:bg-sun-400',
  'outline-light': 'border border-white/60 text-white hover:bg-white hover:text-ocean-900',
  'outline-dark': 'border border-ocean-900 text-ocean-900 hover:bg-ocean-900 hover:text-white',
  'ghost-dark': 'bg-ocean-900 text-white hover:bg-ocean-800',
};

const MotionLink = motion.create(Link);

export default function ButtonLink({
  to,
  children,
  variant = 'primary',
  icon,
  iconPosition = 'end',
  magnetic = false,
  className,
  ariaLabel,
}: ButtonLinkProps) {
  const { x, y, onMouseMove, onMouseLeave } = useMagnetic(0.28);

  return (
    <MotionLink
      to={to}
      aria-label={ariaLabel}
      style={magnetic ? { x, y } : undefined}
      onMouseMove={magnetic ? onMouseMove : undefined}
      onMouseLeave={magnetic ? onMouseLeave : undefined}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-semibold transition-colors duration-300',
        variants[variant],
        className,
      )}
    >
      {icon && iconPosition === 'start' ? (
        <Icon name={icon} size={18} className="transition-transform duration-300 group-hover:-translate-x-1" />
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === 'end' ? (
        <Icon name={icon} size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </MotionLink>
  );
}
