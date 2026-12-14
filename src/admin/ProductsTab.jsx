import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Loader2,
  Package,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { slugify } from '../lib/format';
import SupabaseNotice from './SupabaseNotice';
import Toast from '../components/ui/Toast';
import { Input, Select, Textarea } from '../components/ui/Field';
import Button from '../components/ui/Button';

const CATEGORIES = [
  { value: 'airplane', label: 'Airplane' },
  { value: 'jet', label: 'Jet' },
  { value: 'glider', label: 'Glider' },
  { value: 'helicopter', label: 'Helicopter' },
  { value: 'accessory', label: 'Accessory' },
];

const BUILD_TYPES = [
  { value: '', label: 'Not specified' },
  { value: 'RTF', label: 'RTF · Ready to fly' },
  { value: 'PNP', label: 'PNP · Plug and play' },
  { value: 'BNF', label: 'BNF · Bind and fly' },
];

const AVAILABILITY = [
  { value: 'in_stock', label: 'In stock' },
  { value: 'out_of_stock', label: 'Out of stock' },
];

const emptyProduct = {
  name: '',
  slug: '',
  brand: '',
  category: 'airplane',
  price: '',
  buildType: '',
  availability: 'in_stock',
  featured: false,
  images: [''],
  description: '',
  specs: {},
};

const textField =
  'w-full rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-secondary focus:outline-none';

function SpecsEditor({ specs, onChange }) {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const addSpec = () => {
    const key = newKey.trim();
    if (!key) return;
    onChange({ ...specs, [key]: newValue.trim() });
    setNewKey('');
    setNewValue('');
  };

  const removeSpec = (key) => {
    const updated = { ...specs };
    delete updated[key];
    onChange(updated);
  };

  return (
    <div className="space-y-2">
      <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
        {Object.entries(specs).map(([key, value]) => (
          <div key={key} className="flex items-center gap-2">
            <input value={key} disabled className={`${textField} flex-1 opacity-70`} />
            <input
              value={value}
              onChange={(event) => onChange({ ...specs, [key]: event.target.value })}
              aria-label={`${key} value`}
              className={`${textField} flex-1`}
            />
            <button
              type="button"
              onClick={() => removeSpec(key)}
              aria-label={`Remove ${key} specification`}
              className="p-1.5 text-muted transition-colors hover:text-danger"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={newKey}
          onChange={(event) => setNewKey(event.target.value)}
          placeholder="Spec name (e.g. wingspan)"
          aria-label="New specification name"
          className={`${textField} flex-1`}
        />
        <input
          value={newValue}
          onChange={(event) => setNewValue(event.target.value)}
          placeholder="Value"
          aria-label="New specification value"
          className={`${textField} flex-1`}
        />
        <Button type="button" variant="outline" size="sm" onClick={addSpec}>
          Add
        </Button>
      </div>
    </div>
  );
}

function ProductForm({ product, onSave, onCancel, saving }) {
  const [form, setForm] = useState({
    ...product,
    slug: product.slug || slugify(product.name || ''),
    images: product.images?.length ? product.images : [''],
  });

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const setImage = (index, value) => {
    const images = [...form.images];
    images[index] = value;
    setField('images', images);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      ...form,
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      brand: form.brand.trim(),
      price: form.price === '' ? null : Number(form.price),
      images: form.images.map((image) => image.trim()).filter(Boolean),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <Input
            label="Product name *"
            value={form.name}
            onChange={(event) => {
              const name = event.target.value;
              setForm((current) => ({
                ...current,
                name,
                slug:
                  current.slug && current.slug !== slugify(current.name) ? current.slug : slugify(name),
              }));
            }}
            required
            placeholder="e.g. FMS 1220mm Ranger V3"
          />
        </div>

        <Input
          label="Slug"
          value={form.slug}
          onChange={(event) => setField('slug', event.target.value)}
          hint="Used in the product URL. Leave blank to generate from the name."
          placeholder="fms-1220mm-ranger-v3"
        />

        <Input
          label="Brand"
          value={form.brand}
          onChange={(event) => setField('brand', event.target.value)}
          placeholder="e.g. FMS"
        />

        <Select
          label="Category *"
          value={form.category}
          onChange={(event) => setField('category', event.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </Select>

        <Select
          label="Build type"
          value={form.buildType}
          onChange={(event) => setField('buildType', event.target.value)}
        >
          {BUILD_TYPES.map((build) => (
            <option key={build.value} value={build.value}>
              {build.label}
            </option>
          ))}
        </Select>

        <Input
          label="Price (₹)"
          type="number"
          min="0"
          value={form.price}
          onChange={(event) => setField('price', event.target.value)}
          hint="Leave blank for out-of-stock models without a listed price."
          placeholder="e.g. 21999"
        />

        <Select
          label="Availability"
          value={form.availability}
          onChange={(event) => setField('availability', event.target.value)}
        >
          {AVAILABILITY.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <div className="md:col-span-2">
          <Textarea
            label="Description"
            value={form.description}
            onChange={(event) => setField('description', event.target.value)}
            rows={3}
            placeholder="Short description shown on the product page…"
          />
        </div>
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-4 py-3">
        <input
          type="checkbox"
          checked={Boolean(form.featured)}
          onChange={(event) => setField('featured', event.target.checked)}
          className="h-4 w-4 accent-secondary"
        />
        <span className="text-sm text-ink">Feature this model on the homepage</span>
      </label>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Product images</p>
        <div className="space-y-2">
          {form.images.map((image, index) => (
            <div key={index} className="flex gap-2">
              <input
                value={image}
                onChange={(event) => setImage(index, event.target.value)}
                aria-label={`Image URL ${index + 1}`}
                className={`${textField} flex-1`}
                placeholder="/src/assets/model.jpg or https://…"
              />
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setField(
                      'images',
                      form.images.filter((_, imageIndex) => imageIndex !== index),
                    )
                  }
                  aria-label={`Remove image ${index + 1}`}
                  className="px-2 text-muted transition-colors hover:text-danger"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => setField('images', [...form.images, ''])}
            className="flex items-center gap-1 text-sm font-semibold text-secondary hover:text-ink"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add another image
          </button>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Technical specifications</p>
        <SpecsEditor specs={form.specs} onChange={(specs) => setField('specs', specs)} />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={saving}>
          {!saving && <Check className="h-4 w-4" aria-hidden="true" />}
          {saving ? 'Saving…' : 'Save product'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

function isMissingColumn(error) {
  return /column .* does not exist|schema cache|could not find the .* column/i.test(error?.message ?? '');
}

export default function ProductsTab() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [toast, setToast] = useState(null);
  const [loadError, setLoadError] = useState('');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  const loadProducts = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setLoadError(error.message);
    } else {
      setProducts(data ?? []);
      setLoadError('');
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  if (!isSupabaseConfigured) {
    return <SupabaseNotice />;
  }

  const handleSave = async (form) => {
    setSaving(true);
    const extendedPayload = {
      name: form.name,
      slug: form.slug,
      brand: form.brand || null,
      category: form.category,
      price: form.price,
      build_type: form.buildType || null,
      availability: form.availability,
      featured: Boolean(form.featured),
      images: form.images,
      description: form.description,
      specs: form.specs,
    };
    const basePayload = {
      name: form.name,
      category: form.category,
      price: form.price,
      images: form.images,
      description: form.description,
      specs: form.specs,
    };

    try {
      const run = async (payload) =>
        editing === 'new'
          ? supabase.from('products').insert([payload])
          : supabase.from('products').update(payload).eq('id', editing);

      let { error } = await run(extendedPayload);
      if (error && isMissingColumn(error)) {
        ({ error } = await run(basePayload));
        if (!error) {
          showToast('Saved with the base schema. Run SUPABASE_SETUP.sql to enable the new fields.', 'error');
        }
      }

      if (error) throw error;
      showToast(editing === 'new' ? 'Product added.' : 'Product updated.');
      setEditing(null);
      loadProducts();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Product deleted.');
    loadProducts();
  };

  const productBeingEdited =
    editing === 'new'
      ? { ...emptyProduct, images: [''] }
      : products.find((product) => product.id === editing) ?? null;

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Products</h2>
          <p className="text-sm text-muted">
            {loading ? 'Loading…' : `${products.length} models in the database`}
          </p>
        </div>
        <Button onClick={() => setEditing('new')}>
          <Plus className="h-4 w-4" aria-hidden="true" /> Add product
        </Button>
      </div>

      {loadError && (
        <div role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          Could not load products: {loadError}
        </div>
      )}

      {editing && productBeingEdited && (
        <div className="rounded-panel border border-accent/30 bg-surface p-5 md:p-6">
          <h3 className="mb-5 font-display text-xl font-semibold text-ink">
            {editing === 'new' ? 'New product' : 'Edit product'}
          </h3>
          <ProductForm
            product={productBeingEdited}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
            saving={saving}
          />
        </div>
      )}

      {loading && products.length === 0 ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-7 w-7 animate-spin text-accent-text" aria-label="Loading products" />
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-panel border border-dashed border-line py-16 text-center text-muted">
          <Package className="mx-auto mb-3 h-9 w-9 opacity-50" aria-hidden="true" />
          <p>No products yet. Add your first model above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center gap-4 p-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                  {product.images?.[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <Package className="m-4 h-6 w-6 text-muted" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink">{product.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-secondary/10 px-2 py-0.5 font-medium capitalize text-secondary">
                      {product.category || 'uncategorised'}
                    </span>
                    <span className="font-semibold text-accent-text">
                      {typeof product.price === 'number'
                        ? `₹${product.price.toLocaleString('en-IN')}`
                        : 'Price on request'}
                    </span>
                    {product.availability === 'out_of_stock' && (
                      <span className="text-danger">Out of stock</span>
                    )}
                    <span className="text-muted">{product.images?.length || 0} images</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expandedId === product.id ? null : product.id)}
                    aria-label={expandedId === product.id ? 'Hide details' : 'Show details'}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    {expandedId === product.id ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(product.id)}
                    aria-label={`Edit ${product.name}`}
                    className="rounded-lg p-2 text-secondary transition-colors hover:bg-surface-2"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product.id, product.name)}
                    aria-label={`Delete ${product.name}`}
                    className="rounded-lg p-2 text-danger transition-colors hover:bg-danger/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {expandedId === product.id && (
                <div className="border-t border-line bg-surface-2/50 px-4 py-3">
                  {product.description && (
                    <p className="mb-3 text-sm text-muted">{product.description}</p>
                  )}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {Object.entries(product.specs || {}).map(([key, value]) => (
                      <div key={key} className="rounded-lg bg-surface px-3 py-2">
                        <p className="text-[10px] uppercase tracking-wide text-muted">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </p>
                        <p className="text-sm font-medium text-ink">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
