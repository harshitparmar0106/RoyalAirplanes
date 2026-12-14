const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatPrice(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'Ask for price';
  return priceFormatter.format(value);
}

export const CATEGORY_META = {
  airplane: { label: 'Airplane', plural: 'Airplanes', description: 'Trainers, scale models and STOL flyers' },
  jet: { label: 'Jet', plural: 'Jets', description: 'EDF jets built for speed and precision' },
  glider: { label: 'Glider', plural: 'Gliders', description: 'Long-span wings for calm, silent flight' },
  helicopter: { label: 'Helicopter', plural: 'Helicopters', description: 'Stable rotor craft for indoor and outdoor flying' },
  accessory: { label: 'Accessory', plural: 'Accessories', description: 'Stands and support gear for your fleet' },
};

export const CATEGORY_ORDER = ['airplane', 'jet', 'glider', 'helicopter', 'accessory'];

export const BUILD_TYPES = ['RTF', 'PNP', 'BNF'];

export function categoryLabel(category, plural = false) {
  const meta = CATEGORY_META[category];
  if (!meta) return plural ? 'Products' : 'Product';
  return plural ? meta.plural : meta.label;
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function truncate(value, length = 120) {
  if (!value || value.length <= length) return value;
  return `${value.slice(0, length).trimEnd()}…`;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  return `${count} ${count === 1 ? singular : plural}`;
}
