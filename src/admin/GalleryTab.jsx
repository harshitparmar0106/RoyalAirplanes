import { useCallback, useEffect, useState } from 'react';
import { Check, Image, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import SupabaseNotice from './SupabaseNotice';
import Toast from '../components/ui/Toast';
import Button from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Field';

const CATEGORIES = ['aviation', 'historic', 'modern', 'aerobatics', 'models'];

const emptyItem = {
  title: '',
  description: '',
  image: '',
  alt: '',
  category: 'aviation',
  sort_order: 0,
};

function GalleryForm({ item, onSave, onCancel, saving }) {
  const [form, setForm] = useState(item);
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <Input
        label="Title *"
        value={form.title}
        onChange={(event) => setField('title', event.target.value)}
        required
        placeholder="e.g. Spitfire Mk IX"
      />

      <Textarea
        label="Description"
        value={form.description}
        onChange={(event) => setField('description', event.target.value)}
        rows={2}
        placeholder="Short description…"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Theme"
          value={form.category}
          onChange={(event) => setField('category', event.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </Select>
        <Input
          label="Sort order"
          type="number"
          value={form.sort_order}
          onChange={(event) => setField('sort_order', Number(event.target.value))}
        />
      </div>

      <Input
        label="Image URL *"
        value={form.image}
        onChange={(event) => setField('image', event.target.value)}
        required
        placeholder="/src/assets/gallery.jpg or https://…"
      />

      <Input
        label="Alt text"
        value={form.alt}
        onChange={(event) => setField('alt', event.target.value)}
        hint="Describe the image for screen readers. Defaults to the title."
        placeholder="A Spitfire in flight"
      />

      {form.image && (
        <img
          src={form.image}
          alt=""
          className="h-32 w-full rounded-xl border border-line bg-surface-2 object-cover"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      )}

      <div className="flex gap-3 pt-1">
        <Button type="submit" loading={saving}>
          {!saving && <Check className="h-4 w-4" aria-hidden="true" />}
          {saving ? 'Saving…' : 'Save item'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function GalleryTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.from('gallery').select('*').order('sort_order');
    if (error) {
      showToast(error.message, 'error');
    } else {
      setItems(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (form) => {
    setSaving(true);
    try {
      const payload = {
        ...form,
        alt: form.alt || form.title,
        category: form.category || 'aviation',
      };
      const basePayload = {
        title: form.title,
        description: form.description,
        image: form.image,
        sort_order: form.sort_order,
      };

      const run = async (body) =>
        editing === 'new'
          ? supabase.from('gallery').insert([body])
          : supabase.from('gallery').update(body).eq('id', editing);

      let { error } = await run(payload);
      if (error && /column .* does not exist|schema cache/i.test(error.message)) {
        ({ error } = await run(basePayload));
      }

      if (error) throw error;
      showToast(editing === 'new' ? 'Gallery item added.' : 'Gallery item updated.');
      setEditing(null);
      load();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    const { error } = await supabase.from('gallery').delete().eq('id', id);
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Gallery item deleted.');
    load();
  };

  if (!isSupabaseConfigured) {
    return <SupabaseNotice />;
  }

  const editItem = editing === 'new' ? { ...emptyItem } : items.find((item) => item.id === editing);

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">Gallery</h2>
          <p className="text-sm text-muted">
            {loading ? 'Loading…' : `${items.length} items in the gallery`}
          </p>
        </div>
        <Button onClick={() => setEditing('new')}>
          <Plus className="h-4 w-4" aria-hidden="true" /> Add item
        </Button>
      </div>

      {editing && editItem && (
        <div className="rounded-panel border border-accent/30 bg-surface p-5 md:p-6">
          <h3 className="mb-5 font-display text-xl font-semibold text-ink">
            {editing === 'new' ? 'New gallery item' : 'Edit gallery item'}
          </h3>
          <GalleryForm
            item={editItem}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
            saving={saving}
          />
        </div>
      )}

      {loading && items.length === 0 ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-7 w-7 animate-spin text-accent-text" aria-label="Loading gallery" />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="group overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="h-40 overflow-hidden bg-surface-2">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <Image className="m-auto mt-14 h-10 w-10 text-muted" aria-hidden="true" />
                )}
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">{item.description}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(item.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line py-1.5 text-xs font-semibold text-secondary transition-colors hover:bg-surface-2"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.title)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger/10"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="col-span-full rounded-panel border border-dashed border-line py-16 text-center text-muted">
              <Image className="mx-auto mb-3 h-9 w-9 opacity-50" aria-hidden="true" />
              <p>No gallery items yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
