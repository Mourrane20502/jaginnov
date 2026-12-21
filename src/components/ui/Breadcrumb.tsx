import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import { fr } from '@/content/fr';

export interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label={fr.a11y.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ocean-100">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.to && !last ? (
                <Link to={item.to} className="link-underline rounded-sm hover:text-white">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="font-medium text-white">
                  {item.label}
                </span>
              )}
              {!last ? <Icon name="chevron-right" size={14} className="text-ocean-300" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
