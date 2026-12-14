import { Link } from 'react-router-dom';
import { ArrowUpRight, Eye } from 'lucide-react';
import { categoryLabel, formatPrice } from '../lib/format';
import { keySpecs } from '../lib/specLabels';
import Badge, { StockBadge } from './ui/Badge';
import SmartImage from './ui/SmartImage';

export default function ProductCard({ product, onQuickView, eager = false, className = '' }) {
  const specs = keySpecs(product.specs, 2);
  const heroImage = product.images?.[0];
  const hoverImage = product.images?.[1];
  const hasHoverImage = Boolean(hoverImage && hoverImage !== heroImage);
  const outOfStock = product.availability === 'out_of_stock';

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-xl ${className}`}
    >
      <div className="relative">
        <Link to={`/planes/${product.slug}`} aria-label={`View ${product.name}`} className="block">
          <div className="relative aspect-[4/3] overflow-hidden bg-stage">
            {heroImage && (
              <div
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
                  hasHoverImage
                    ? 'opacity-100 group-hover:opacity-0 group-focus-within:opacity-0'
                    : 'opacity-100'
                }`}
              >
                <SmartImage
                  src={heroImage}
                  alt={`${product.name}${hasHoverImage ? ', front view' : ''}`}
                  className="h-full w-full"
                  imgClassName="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  eager={eager}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            )}

            {hasHoverImage && (
              <div className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                <SmartImage
                  src={hoverImage}
                  alt={`${product.name}, alternate view`}
                  className="h-full w-full"
                  imgClassName="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  eager={eager}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
              <Badge tone="neutral">{categoryLabel(product.category)}</Badge>
              {outOfStock && (
                <StockBadge availability={product.availability} className="bg-red-600 text-white" />
              )}
            </div>
          </div>
        </Link>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-2 text-xs font-semibold text-ink opacity-0 shadow-sm transition-all hover:bg-surface-2 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            Quick view
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-text">
          {product.brand}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-semibold leading-snug text-ink">
          <Link to={`/planes/${product.slug}`} className="transition-colors hover:text-accent-text">
            {product.name}
          </Link>
        </h3>

        {specs.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {specs.map((spec) => (
              <li
                key={spec.key}
                className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] font-medium text-muted"
              >
                {spec.label}: <span className="text-ink">{spec.value}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              {outOfStock ? 'Availability' : 'Price'}
            </p>
            {outOfStock ? (
              <p className="mt-1 text-sm font-semibold text-danger">Ask about restock</p>
            ) : (
              <p className="mt-1 text-lg font-bold text-ink">{formatPrice(product.price)}</p>
            )}
          </div>
          <Link
            to={`/planes/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-secondary transition-colors hover:text-ink"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}