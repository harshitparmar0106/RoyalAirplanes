import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ChevronRight,
  Mail,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useProduct, useProducts } from '../lib/hooks';
import { formatPrice, categoryLabel } from '../lib/format';
import { groupSpecs, keySpecs } from '../lib/specLabels';
import Seo from './Seo';
import Breadcrumbs from './ui/Breadcrumbs';
import Badge, { StockBadge } from './ui/Badge';
import Button from './ui/Button';
import ProductCard from './ProductCard';
import ProductGallery from './ProductGallery';
import ProductModal from './ProductModal';
import SectionHeading from './ui/SectionHeading';
import Skeleton from './ui/Skeleton';

const TABS = [
  { id: 'specs', label: 'Specifications' },
  { id: 'need', label: 'What you need to fly' },
  { id: 'support', label: 'Shipping & support' },
];

export default function ViewProduct() {
  const { slug } = useParams();
  const { product, loading, notFound } = useProduct(slug);
  const { products } = useProducts();
  const [activeTab, setActiveTab] = useState('specs');
  const [quickView, setQuickView] = useState(null);
  const [shareStatus, setShareStatus] = useState('');

  const specGroups = useMemo(() => groupSpecs(product?.specs ?? {}), [product]);
  const highlights = useMemo(() => keySpecs(product?.specs ?? {}, 4), [product]);

  const related = useMemo(() => {
    if (!product) return [];
    const others = products.filter((item) => item.id !== product.id);
    const sameCategory = others.filter((item) => item.category === product.category);
    const sameBrand = others.filter(
      (item) => item.brand === product.brand && item.category !== product.category,
    );
    return [...sameCategory, ...sameBrand, ...others]
      .filter((item, index, list) => list.findIndex((entry) => entry.id === item.id) === index)
      .slice(0, 4);
  }, [product, products]);

  const jsonLd = useMemo(() => {
    if (!product) return null;
    const productUrl = `${window.location.origin}/planes/${product.slug}`;
    const image = product.images[0]
      ? new URL(product.images[0], window.location.origin).href
      : undefined;

    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: image ? [image] : undefined,
      sku: product.id,
      brand: { '@type': 'Brand', name: product.brand },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: product.price ?? undefined,
        availability:
          product.availability === 'in_stock'
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        url: productUrl,
      },
    };
  }, [product]);

  if (loading && !product) {
    return (
      <div className="container-page pb-20 pt-32">
        <Skeleton className="h-6 w-48" />
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-52" />
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <>
        <Seo title="Model not found" description="This model could not be found." path="/planes" noindex />
        <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <p className="eyebrow text-accent-text">404 · Fleet</p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-ink">Model not found</h1>
          <p className="mt-4 max-w-md text-sm text-muted">
            This aircraft may have been renamed or removed from the fleet. Browse the current
            collection instead.
          </p>
          <Button as={Link} to="/planes" className="mt-8">
            Back to the fleet
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </>
    );
  }

  if (String(slug) !== product.slug) {
    return <Navigate to={`/planes/${product.slug}`} replace />;
  }

  const productUrl = `${window.location.origin}/planes/${product.slug}`;
  const whatsappMessage = encodeURIComponent(
    `Hi Royal Airplanes, I am interested in the ${product.name} (${productUrl}). Could you share availability and the next steps?`,
  );
  const mailto = `mailto:royalairplanes@gmail.com?subject=${encodeURIComponent(
    `Enquiry: ${product.name}`,
  )}&body=${encodeURIComponent(`Hi Royal Airplanes,\n\nI am interested in the ${product.name}.\n${productUrl}\n\nCould you share availability and pricing details?\n`)}`;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, text: product.description, url: productUrl });
        setShareStatus('Shared successfully.');
      } else {
        await navigator.clipboard.writeText(productUrl);
        setShareStatus('Link copied to clipboard.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') setShareStatus('Could not share this link.');
    }
  };

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = TABS[(index + direction + TABS.length) % TABS.length];
    setActiveTab(next.id);
    document.getElementById(`product-tab-${next.id}`)?.focus();
  };

  const requiredSpecs = specGroups
    .flatMap((group) => group.items)
    .filter((spec) => spec.key.toLowerCase().startsWith('required'));

  return (
    <>
      <Seo
        title={product.name}
        description={product.description}
        path={`/planes/${product.slug}`}
        image={product.images[0]}
        type="product"
        jsonLd={jsonLd}
      />

      <div className="container-page pb-20 pt-28 md:pt-32">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Our Fleet', to: '/planes' },
            { label: product.model || product.name },
          ]}
        />

        <div className="mt-8 grid min-w-0 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <ProductGallery key={product.id} product={product} />

          <div className="min-w-0 lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{categoryLabel(product.category)}</Badge>
              {product.buildType && <Badge tone="secondary">{product.buildType}</Badge>}
              <StockBadge availability={product.availability} />
            </div>

            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
              {product.brand}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-[1.05] text-ink sm:text-4xl md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-end gap-3">
              {product.price === null ? (
                <p className="text-2xl font-bold text-danger">Ask about availability</p>
              ) : (
                <p className="text-3xl font-bold text-ink">{formatPrice(product.price)}</p>
              )}
              {product.availability === 'out_of_stock' && (
                <p className="pb-1 text-sm text-muted">Restock timelines vary by model.</p>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">{product.description}</p>

            {highlights.length > 0 && (
              <dl className="mt-6 grid grid-cols-2 gap-2">
                {highlights.map((spec) => (
                  <div key={spec.key} className="rounded-xl border border-line bg-surface-2 px-3 py-2.5">
                    <dt className="text-[10px] uppercase tracking-wide text-muted">{spec.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-7 space-y-2">
              <a
                href={`https://wa.me/919464394202?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {product.availability === 'in_stock' ? 'Enquire on WhatsApp' : 'Ask about restock'}
              </a>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={mailto}
                  className="flex items-center justify-center gap-2 rounded-full border border-line px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
                <a
                  href="tel:+919464394202"
                  className="flex items-center justify-center gap-2 rounded-full border border-line px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 rounded-full border border-line px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  Share
                </button>
              </div>
              {shareStatus && (
                <p role="status" className="text-center text-xs text-muted">
                  {shareStatus}
                </p>
              )}
            </div>

            <div className="mt-6 grid gap-2 rounded-2xl border border-line bg-surface p-4 text-xs text-muted sm:grid-cols-2">
              <p className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-accent-text" aria-hidden="true" />
                Pan-India shipping
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent-text" aria-hidden="true" />
                Quality-checked model
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div
            role="tablist"
            aria-label="Product information"
            className="flex gap-1 overflow-x-auto border-b border-line"
          >
            {TABS.map((tab, index) => (
              <button
                key={tab.id}
                id={`product-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`product-panel-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`shrink-0 border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'border-accent text-ink'
                    : 'border-transparent text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'specs' && (
              <div
                id="product-panel-specs"
                role="tabpanel"
                aria-labelledby="product-tab-specs"
                className="space-y-8"
              >
                {specGroups.length === 0 ? (
                  <p className="text-sm text-muted">Specifications will be available soon.</p>
                ) : (
                  specGroups.map((group) => (
                    <section key={group.group}>
                      <h2 className="eyebrow text-accent-text">{group.group}</h2>
                      <dl className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                        {group.items.map((spec) => (
                          <div key={spec.key} className="bg-surface px-4 py-3">
                            <dt className="text-xs text-muted">{spec.label}</dt>
                            <dd className="mt-1 text-sm font-semibold text-ink">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  ))
                )}
              </div>
            )}

            {activeTab === 'need' && (
              <div
                id="product-panel-need"
                role="tabpanel"
                aria-labelledby="product-tab-need"
                className="max-w-3xl space-y-5 text-sm leading-relaxed text-muted"
              >
                <p>
                  {product.buildType === 'RTF' &&
                    'This is a ready-to-fly package. Check the specification table for exactly which battery, charger and radio equipment is included.'}
                  {product.buildType === 'PNP' &&
                    'This is a plug-and-play model. You will need a compatible transmitter, receiver, battery and charger — check the specifications for the recommended items.'}
                  {product.buildType === 'BNF' &&
                    'This is a bind-and-fly model. You will need a compatible transmitter plus the recommended battery and charger.'}
                  {!product.buildType &&
                    'Check the specification table for the equipment included with this model and the items you will need to supply.'}
                </p>
                {requiredSpecs.length > 0 && (
                  <ul className="space-y-2">
                    {requiredSpecs.map((spec) => (
                      <li key={spec.key} className="rounded-xl border border-line bg-surface p-3">
                        <span className="font-semibold text-ink">{spec.label}:</span> {spec.value}
                      </li>
                    ))}
                  </ul>
                )}
                <p>
                  Not sure whether your radio or batteries are compatible?{' '}
                  <Link to="/contact" className="font-semibold text-secondary">
                    Ask us before ordering
                  </Link>
                  .
                </p>
              </div>
            )}

            {activeTab === 'support' && (
              <div
                id="product-panel-support"
                role="tabpanel"
                aria-labelledby="product-tab-support"
                className="max-w-3xl space-y-5 text-sm leading-relaxed text-muted"
              >
                <p>
                  We ship across India. Delivery timelines and shipping charges depend on the size
                  of the model and your location — contact us for a quote before ordering.
                </p>
                <p>
                  Every model is checked before dispatch. If you need help with assembly, radio
                  setup or your first flight, reach us on WhatsApp at{' '}
                  <a href="tel:+919464394202" className="font-semibold text-secondary">
                    +91 94643 94202
                  </a>{' '}
                  or email{' '}
                  <a href="mailto:royalairplanes@gmail.com" className="font-semibold text-secondary">
                    royalairplanes@gmail.com
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-10 border-t border-line pt-12">
            <SectionHeading
              eyebrow="Keep exploring"
              title="Related models"
              action={
                <Button as={Link} to="/planes" variant="outline">
                  View all
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} onQuickView={setQuickView} />
              ))}
            </div>
          </section>
        )}
      </div>

      {quickView && <ProductModal product={quickView} onClose={() => setQuickView(null)} />}
    </>
  );
}
