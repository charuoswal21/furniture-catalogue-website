import { Link } from 'react-router-dom';
import { FurnitureItem } from '../data/catalogue';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  item: FurnitureItem;
  compact?: boolean;
}

export function ProductCard({ item, compact = false }: ProductCardProps) {
  const detailHref = `/furniture/${encodeURIComponent(item.slug)}`;
  const enquireHref = `/contact?furniture=${encodeURIComponent(item.name)}&category=${encodeURIComponent(
    item.categoryLabel
  )}`;

  return (
    <article className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col justify-between hover:border-light-primary transition-colors duration-150 ease-state-change">
      <Link
        to={detailHref}
        className="block aspect-[4/3] bg-light-surface-container overflow-hidden"
        aria-label={`View ${item.name} details`}
      >
        <SafeImage
          src={item.img}
          fallbackSrc={item.fallbackImg}
          alt={`${item.name} in ${item.materials} — ${item.shortDesc}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-image-hover"
        />
      </Link>

      <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
        <header>
          <span className="font-label text-label-md text-light-secondary uppercase">
            {compact ? item.categoryLabel.replace(' Furniture', '') : item.categoryLabel}
          </span>
          <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
            <Link to={detailHref} className="hover:text-light-primary transition-colors">
              {item.name}
            </Link>
          </h3>
          {compact && (
            <p className="font-label text-label-md text-light-on-surface-variant tabular-nums mt-1">
              {item.dimensions}
            </p>
          )}
        </header>

        <p
          className={`font-body ${
            compact ? 'text-body-sm' : 'text-body-md'
          } text-light-on-surface-variant`}
        >
          {item.shortDesc}
        </p>

        {!compact && (
          <div className="border-t border-light-outline-variant pt-gutter-sm mt-auto flex flex-col gap-1.5 text-body-sm">
            <p className="font-body text-body-sm text-light-on-surface">
              <span className="font-bold">Materials:</span> {item.materials}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              <span className="font-bold text-light-on-surface">Finishes:</span> {item.finishes}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              <span className="font-bold text-light-on-surface">Colours:</span>{' '}
              {item.colours.join(', ')}
            </p>
            <p className="font-label text-label-md text-light-primary tabular-nums pt-1">
              {item.dimensions}
            </p>
          </div>
        )}
      </div>

      <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex items-center gap-gutter-sm border-t border-light-outline-variant">
        <Link
          to={detailHref}
          aria-label={`View ${item.name} details and specifications`}
          className="flex-1 text-center border border-light-primary text-light-primary py-2.5 px-2 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors duration-150 ease-state-change whitespace-nowrap"
        >
          View Details
        </Link>
        <Link
          to={enquireHref}
          aria-label={`Enquire about ${item.name}`}
          className="flex-1 text-center bg-light-primary text-light-on-primary py-2.5 px-2 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-150 ease-state-change whitespace-nowrap"
        >
          {compact ? 'Enquire' : 'Enquire About Design'}
        </Link>
      </footer>
    </article>
  );
}
