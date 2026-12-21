import { fr } from '@/content/fr';

export default function SectionFallback({ minHeight = 480 }: { minHeight?: number }) {
  return (
    <div className="flex items-center justify-center" style={{ minHeight }} role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-ocean-200 border-t-ocean-600 motion-reduce:animate-none" />
      <span className="sr-only">{fr.a11y.loading}</span>
    </div>
  );
}
