import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Filter, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useProducts } from '../lib/hooks';
import { CATEGORY_META, CATEGORY_ORDER, categoryLabel, formatPrice, pluralize } from '../lib/format';
import { getPriceBounds } from '../lib/normalize';
import Seo from '../components/Seo';
import PageHeader from '../components/ui/PageHeader';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import FilterChips from '../components/ui/FilterChips';
import PriceRange from '../components/ui/PriceRange';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/ui/Skeleton';
import Drawer from '../components/ui/Drawer';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'newest', label: 'Newest' },
];

function Filters({ products, values, onChange, onClear, bounds, hasActiveFilters }) {
  const categoryOptions = [
    { value: 'all', label: 'All models', count: products.length },
    ...CATEGORY_ORDER.map((category) => ({
      value: category,
      label: categoryLabel(category, true),
      count: products.filter((product) => product.category === category).length,
    })),
  ];

  const brands = [...new Set(products.map((product) => product.brand))].sort();
  const brandOptions = [
    { value: 'all', label: 'All brands' },
    ...brands.map((brand) => ({
      value: brand,
      label: brand,
      count: products.filter((product) => product.brand === brand).length,
    })),
  ];

  const buildOptions = [
    { value: 'all', label: 'Any build' },
    ...['RTF', 'PNP', 'BNF'].map((build) => ({
      value: build,
      label: build,
      count: products.filter((product) => product.buildType === build).length,
    })),
  ];

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-ink">
          <SlidersHorizontal className="h-4 w-4 text-accent-text" aria-hidden="true" />
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Clear all
          </button>
        )}
      </div>

      <FilterChips
        label="Category"
        options={categoryOptions}
        value={values.category}
        onChange={(category) => onChange({ category })}
      />

      <FilterChips
        label="Brand"
        options={brandOptions}
        value={values.brand}
        onChange={(brand) => onChange({ brand })}
      />

      <FilterChips
        label="Build type"
        options={buildOptions}
        value={values.build}
        onChange={(build) => onChange({ build })}
      />

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">Availability</p>
        <button
          type="button"
          aria-pressed={values.stockOnly}
          onClick={() => onChange({ stockOnly: !values.stockOnly })}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
            values.stockOnly
              ? 'border-ink bg-ink text-canvas'
              : 'border-line bg-surface text-ink hover:border-line-strong'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${values.stockOnly ? 'bg-success' : 'bg-muted'}`}
            aria-hidden="true"
          />
          In stock only
        </button>
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">Price range</p>
        <PriceRange
          bounds={bounds}
          value={values.price}
          onChange={([min, max]) => onChange({ min, max })}
        />
      </div>
    </div>
  );
}

function sortProducts(items, sort) {
  const copy = [...items];

  if (sort === 'price-asc' || sort === 'price-desc') {
    const direction = sort === 'price-asc' ? 1 : -1;
    copy.sort((a, b) => {
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return (a.price - b.price) * direction;
    });
    return copy;
  }

  if (sort === 'name-asc') {
    copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }

  if (sort === 'newest') {
    copy.sort((a, b) => String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? '')));
    return copy;
  }

  copy.sort((a, b) => {
    const stockRank = (product) => (product.availability === 'in_stock' ? 0 : 1);
    if (stockRank(a) !== stockRank(b)) return stockRank(a) - stockRank(b);
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return copy;
}

export default function Products() {
  const { products, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const bounds = useMemo(() => getPriceBounds(products), [products]);

  const category = searchParams.get('category') || 'all';
  const brand = searchParams.get('brand') || 'all';
  const build = searchParams.get('build') || 'all';
  const stockOnly = searchParams.get('stock') === 'in';
  const sort = searchParams.get('sort') || 'featured';
  const minParam = Number(searchParams.get('min'));
  const maxParam = Number(searchParams.get('max'));
  const hasMinParam = searchParams.has('min');
  const hasMaxParam = searchParams.has('max');
  const price = useMemo(
    () => [
      Number.isFinite(minParam) && hasMinParam ? minParam : bounds[0],
      Number.isFinite(maxParam) && hasMaxParam ? maxParam : bounds[1],
    ],
    [minParam, maxParam, hasMinParam, hasMaxParam, bounds],
  );

  const [queryInput, setQueryInput] = useState(searchParams.get('q') ?? '');
  const lastQueryRef = useRef(searchParams.get('q') ?? '');

  const updateParams = useCallback(
    (updates) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          Object.entries(updates).forEach(([key, value]) => {
            if (value === undefined || value === null || value === '' || value === 'all' || value === false) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (queryInput !== lastQueryRef.current) {
        lastQueryRef.current = queryInput;
        updateParams({ q: queryInput });
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [queryInput, updateParams]);

  useEffect(() => {
    const urlQuery = searchParams.get('q') ?? '';
    if (urlQuery !== lastQueryRef.current) {
      lastQueryRef.current = urlQuery;
      setQueryInput(urlQuery);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const query = (searchParams.get('q') ?? '').trim().toLowerCase();

    return products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (brand !== 'all' && product.brand !== brand) return false;
      if (build !== 'all' && product.buildType !== build) return false;
      if (stockOnly && product.availability !== 'in_stock') return false;
      if (product.price === null) return !searchParams.has('min') && !searchParams.has('max');
      if (product.price < price[0] || product.price > price[1]) return false;

      if (query) {
        const haystack = `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [products, category, brand, build, stockOnly, price, searchParams]);

  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort]);

  const activeFilters = [
    category !== 'all' && {
      key: 'category',
      label: categoryLabel(category, true),
      clear: () => updateParams({ category: null }),
    },
    brand !== 'all' && { key: 'brand', label: brand, clear: () => updateParams({ brand: null }) },
    build !== 'all' && { key: 'build', label: build, clear: () => updateParams({ build: null }) },
    stockOnly && { key: 'stock', label: 'In stock only', clear: () => updateParams({ stock: null }) },
    (searchParams.has('min') || searchParams.has('max')) && {
      key: 'price',
      label: `${formatPrice(price[0])} – ${formatPrice(price[1])}`,
      clear: () => updateParams({ min: null, max: null }),
    },
    searchParams.get('q') && {
      key: 'q',
      label: `“${searchParams.get('q')}”`,
      clear: () => {
        setQueryInput('');
        lastQueryRef.current = '';
        updateParams({ q: null });
      },
    },
  ].filter(Boolean);

  const handleClear = () => {
    setQueryInput('');
    lastQueryRef.current = '';
    setSearchParams({}, { replace: true });
  };

  const values = { category, brand, build, stockOnly, price };
  const filterPanel = (
    <Filters
      products={products}
      values={values}
      onChange={updateParams}
      onClear={handleClear}
      bounds={bounds}
      hasActiveFilters={activeFilters.length > 0}
    />
  );

  return (
    <>
      <Seo
        title="Our Fleet"
        description="Browse RC airplanes, jets, gliders, helicopters and accessories at Royal Airplanes. Filter by brand, build type, availability and price."
        path="/planes"
      />
      <PageHeader
        eyebrow="The collection"
        title="Our Fleet"
        description="Fifteen carefully selected models, from forgiving trainers to 90 mm EDF jets. Filter the fleet, compare specs and ask us anything before you buy."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Fleet' }]}
        action={
          <div className="rounded-2xl border border-line bg-surface px-5 py-4 text-sm">
            <p className="font-semibold text-ink">Buying is by enquiry</p>
            <p className="mt-1 text-muted">
              Email{' '}
              <a href="mailto:royalairplanes@gmail.com" className="font-medium text-secondary">
                royalairplanes@gmail.com
              </a>{' '}
              or{' '}
              <a
                href="https://wa.me/919464394202"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-secondary"
              >
                WhatsApp us
              </a>
              .
            </p>
          </div>
        }
      />

      <section className="py-10 md:py-14">
        <div className="container-page">
          <div className="mb-6 flex flex-col gap-3 rounded-card border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative flex-1">
              <span className="sr-only">Search the fleet</span>
              <input
                type="search"
                value={queryInput}
                onChange={(event) => setQueryInput(event.target.value)}
                placeholder="Search models, brands or categories…"
                aria-label="Search the fleet"
                className="w-full rounded-full border border-line-strong bg-surface-2 px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-secondary focus:outline-none"
              />
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-2 lg:hidden"
              >
                <Filter className="h-4 w-4" aria-hidden="true" />
                Filters
              </button>
              <label className="flex items-center gap-2 text-sm text-muted">
                <span className="hidden sm:inline">Sort</span>
                <select
                  value={sort}
                  onChange={(event) => updateParams({ sort: event.target.value })}
                  aria-label="Sort models"
                  className="rounded-full border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink focus:border-secondary focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Active
              </span>
              {activeFilters.map((filter) => (
                <button
                  key={filter.key}
                  type="button"
                  onClick={filter.clear}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-2"
                  aria-label={`Remove filter ${filter.label}`}
                >
                  {filter.label}
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-start gap-10">
            <aside className="sticky top-28 hidden w-64 shrink-0 rounded-panel border border-line bg-surface p-6 lg:block">
              {filterPanel}
            </aside>

            <div className="min-w-0 flex-1">
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="text-sm text-muted" role="status">
                  {loading ? 'Loading the fleet…' : pluralize(sorted.length, 'model')} found
                </p>
              </div>

              {loading && sorted.length === 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <Skeleton key={index} className="h-96" />
                  ))}
                </div>
              ) : sorted.length === 0 ? (
                <EmptyState
                  title="No models match these filters"
                  description="Try clearing one or two filters, or search for a different brand or category."
                  action={
                    <Button onClick={handleClear} variant="outline">
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Reset filters
                    </Button>
                  }
                />
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {sorted.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={setQuickView}
                      eager={index < 3}
                    />
                  ))}
                </div>
              )}

              <div className="mt-10 rounded-panel border border-line bg-surface-2/60 p-6 text-sm text-muted">
                <p className="font-semibold text-ink">Need help choosing?</p>
                <p className="mt-1">
                  Tell us your experience level and where you plan to fly. We will recommend a model
                  and the batteries or radio gear it needs. <Link to="/contact" className="font-semibold text-secondary">Contact us</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {filtersOpen && (
        <Drawer title="Filter the fleet" onClose={() => setFiltersOpen(false)} side="left">
          {filterPanel}
          <Button onClick={() => setFiltersOpen(false)} className="mt-8 w-full">
            Show {pluralize(sorted.length, 'model')}
          </Button>
        </Drawer>
      )}

      {quickView && <ProductModal product={quickView} onClose={() => setQuickView(null)} />}
    </>
  );
}
