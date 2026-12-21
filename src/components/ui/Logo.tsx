import logoColor from '@/assets/brand/logo.png';
import logoWhite from '@/assets/brand/logo-blanc.png';
import { cn } from '@/lib/format';

interface LogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/** Logo officiel JAG INNOV : version couleur sur fond clair, version blanche sur fond sombre. */
export default function Logo({ tone = 'dark', className }: LogoProps) {
  return (
    <img
      src={tone === 'light' ? logoWhite : logoColor}
      alt="JAG INNOV"
      width={200}
      height={100}
      decoding="async"
      className={cn('h-12 w-auto', className)}
    />
  );
}
