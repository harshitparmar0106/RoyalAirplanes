import { slugify } from './format';

const PRODUCT_DESCRIPTIONS = {
  1: 'A stable 4-channel helicopter with altitude hold and a 6-axis gyro, made for smooth indoor flights and easy 3D flips.',
  2: 'A versatile 1220 mm trainer with Reflex V3 stabilisation, tricycle gear and easy battery access — an ideal first airplane.',
  3: 'A 90 mm EDF sport jet with retracts, flaps and a 12-blade fan, built for scale speed and confident aerobatics.',
  4: 'A large 1700 mm bush plane with flaps and LED lighting, tuned for slow, stable STOL-style flying.',
  5: 'A 70 mm EDF jet with retracts and flaps that delivers crisp aerobatics from a compact airframe.',
  6: 'A 2300 mm glider with a wide span and light wing loading for long, graceful thermal flights.',
  7: 'A red STOL trainer with flaps and a 4S power system, combining predictable handling with short-field capability.',
  8: 'A 1.5 m seaplane supplied with floats and wheels, ready for lakes, grass strips and everything in between.',
  9: 'A classic 1300 mm biplane with a 4S setup and gentle, scale-like flight characteristics.',
  10: 'A 1300 mm STOL airplane with vector stabilisation and flaps for short take-offs, slow passes and easy landings.',
  11: 'A tiny 510 mm ready-to-fly trainer with its own 2.4 GHz radio — fly almost anywhere, indoors or out.',
  12: 'An 1800 mm 6S bush plane with flaps, lights and vector stabilisation for big-air confidence.',
  13: 'A twin 64 mm EDF fighter with retracts and navigation lights for high-speed scale jet sorties.',
  14: 'A 1400 mm four-in-one PNP model that adapts to different wing and landing-gear configurations.',
  15: 'A high-density foam stand that keeps your model secure during assembly, storage and display.',
};

const BRAND_PREFIXES = ['RC ERA', 'FMS', 'Dynam', 'Arrows', 'Kootai', 'Pandora', 'Freewing'];

const FEATURED_IDS = new Set([2, 3, 4, 5, 12, 13]);

function detectBrand(name = '') {
  return BRAND_PREFIXES.find((brand) => name.toLowerCase().startsWith(brand.toLowerCase())) ?? 'Royal Airplanes';
}

function detectBuildType(name = '') {
  const match = name.match(/\b(RTF|PNP|BNF)\b/i);
  return match ? match[1].toUpperCase() : null;
}

function detectAvailability(rawPrice, availability) {
  if (availability) return availability;
  if (typeof rawPrice === 'string' && /out of stock|sold out|unavailable/i.test(rawPrice)) {
    return 'out_of_stock';
  }
  return 'in_stock';
}

function parsePrice(rawPrice) {
  if (typeof rawPrice === 'number') return rawPrice;
  if (typeof rawPrice === 'string') {
    const numeric = Number(rawPrice.replace(/[^\d.]/g, ''));
    return Number.isFinite(numeric) && numeric > 0 ? numeric : null;
  }
  return null;
}

function normalizeCategory(category = '') {
  const value = String(category).toLowerCase();
  if (value === 'accessories' || value === 'accessory') return 'accessory';
  return value || 'airplane';
}

export function normalizeProduct(row) {
  const name = row.name?.trim() || 'Untitled model';
  const rawPrice = row.price;
  const availability = detectAvailability(rawPrice, row.availability);
  const images = row.images ?? row.image;
  const id = String(row.id ?? slugify(name));

  return {
    id,
    slug: row.slug || slugify(name),
    name,
    brand: row.brand || detectBrand(name),
    model: row.model || name.split(' ').slice(0, 4).join(' '),
    subtitle: row.subtitle || '',
    category: normalizeCategory(row.category),
    price: availability === 'out_of_stock' ? null : parsePrice(rawPrice),
    availability,
    buildType: row.buildType || row.build_type || detectBuildType(name),
    images: Array.isArray(images) ? images.filter(Boolean) : images ? [images] : [],
    specs: row.specs && typeof row.specs === 'object' ? row.specs : {},
    description: row.description || PRODUCT_DESCRIPTIONS[Number(id)] || `The ${name} is part of the Royal Airplanes collection. Contact us for availability, setup advice and pricing.`,
    featured: row.featured ?? FEATURED_IDS.has(Number(id)),
    createdAt: row.created_at || null,
  };
}

export function normalizeGalleryItem(row, index = 0) {
  const title = row.title?.trim() || 'Untitled image';
  return {
    id: String(row.id ?? index),
    title,
    description: row.description || '',
    image: row.image || row.image_url || '',
    alt: row.alt || title,
    category: row.category || 'aviation',
  };
}

export function normalizeSliderImage(row, index = 0) {
  if (typeof row === 'string') {
    return {
      id: `slide-${index}`,
      image: row,
      alt: `Royal Airplanes model ${index + 1}`,
      caption: '',
      link: '',
    };
  }

  return {
    id: String(row.id ?? index),
    image: row.image_url || row.image || '',
    alt: row.alt || row.label || `Royal Airplanes model ${index + 1}`,
    caption: row.caption || row.label || '',
    link: row.link || '',
  };
}

export function getPriceBounds(products) {
  const prices = products.map((product) => product.price).filter((price) => typeof price === 'number');
  if (prices.length === 0) return [0, 100000];
  return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
}

export function matchesProductKey(product, key) {
  return product.slug === key || product.id === String(key);
}
