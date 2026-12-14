import { formatPrice } from '../../lib/format';

export default function PriceRange({ bounds, value, onChange }) {
  const [minBound, maxBound] = bounds;
  const [minValue, maxValue] = value;

  const setMin = (next) => {
    const numeric = Math.max(minBound, Math.min(Number(next) || 0, maxValue));
    onChange([numeric, maxValue]);
  };

  const setMax = (next) => {
    const numeric = Math.min(maxBound, Math.max(Number(next) || 0, minValue));
    onChange([minValue, numeric]);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm font-medium text-ink">
        <span>{formatPrice(minValue)}</span>
        <span>{formatPrice(maxValue)}</span>
      </div>
      <div className="space-y-3">
        <label className="block">
          <span className="sr-only">Minimum price</span>
          <input
            type="range"
            min={minBound}
            max={maxBound}
            step={500}
            value={minValue}
            onChange={(event) => setMin(event.target.value)}
            aria-label="Minimum price"
            className="w-full accent-secondary"
          />
        </label>
        <label className="block">
          <span className="sr-only">Maximum price</span>
          <input
            type="range"
            min={minBound}
            max={maxBound}
            step={500}
            value={maxValue}
            onChange={(event) => setMax(event.target.value)}
            aria-label="Maximum price"
            className="w-full accent-secondary"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1">
          <span className="text-xs font-medium text-muted">Min (₹)</span>
          <input
            type="number"
            min={minBound}
            max={maxValue}
            value={minValue}
            onChange={(event) => setMin(event.target.value)}
            aria-label="Minimum price in rupees"
            className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-secondary focus:outline-none"
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-medium text-muted">Max (₹)</span>
          <input
            type="number"
            min={minValue}
            max={maxBound}
            value={maxValue}
            onChange={(event) => setMax(event.target.value)}
            aria-label="Maximum price in rupees"
            className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-secondary focus:outline-none"
          />
        </label>
      </div>
    </div>
  );
}
