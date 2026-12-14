import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical, Loader2, Plus, SlidersHorizontal, Trash2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import SupabaseNotice from './SupabaseNotice';
import Toast from '../components/ui/Toast';
import Button from '../components/ui/Button';
import { Input } from '../components/ui/Field';

export default function SliderTab() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [newUrl, setNewUrl] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [adding, setAdding] = useState(false);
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
    const { data, error } = await supabase
      .from('slider_images')
      .select('*')
      .order('sort_order');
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

  const handleAdd = async (event) => {
    event.preventDefault();
    if (!newUrl.trim()) return;
    setAdding(true);
    const maxOrder = items.reduce((max, item) => Math.max(max, item.sort_order || 0), 0);
    const { error } = await supabase.from('slider_images').insert([
      {
        image_url: newUrl.trim(),
        label: newLabel.trim() || null,
        sort_order: maxOrder + 1,
      },
    ]);
    if (error) {
      showToast(error.message, 'error');
    } else {
      showToast('Slider image added.');
      setNewUrl('');
      setNewLabel('');
      load();
    }
    setAdding(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this slider image?')) return;
    const { error } = await supabase.from('slider_images').delete().eq('id', id);
    if (error) {
      showToast(error.message, 'error');
      return;
    }
    showToast('Slider image removed.');
    load();
  };

  const swap = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const current = items[index];
    const other = items[target];
    const currentOrder = current.sort_order ?? index;
    const otherOrder = other.sort_order ?? target;

    await supabase.from('slider_images').update({ sort_order: otherOrder }).eq('id', current.id);
    await supabase.from('slider_images').update({ sort_order: currentOrder }).eq('id', other.id);
    load();
  };

  if (!isSupabaseConfigured) {
    return <SupabaseNotice />;
  }

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Hero slider</h2>
        <p className="text-sm text-muted">
          These images rotate in the homepage hero — {items.length} images
        </p>
      </div>

      <form onSubmit={handleAdd} className="space-y-4 rounded-panel border border-line bg-surface p-5">
        <h3 className="font-semibold text-ink">Add slider image</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Image URL *"
            value={newUrl}
            onChange={(event) => setNewUrl(event.target.value)}
            required
            placeholder="/src/assets/hero.jpg or https://…"
          />
          <Input
            label="Caption (optional)"
            value={newLabel}
            onChange={(event) => setNewLabel(event.target.value)}
            placeholder="Shown in the hero caption"
          />
        </div>
        {newUrl && (
          <img
            src={newUrl}
            alt=""
            className="h-36 w-full rounded-xl border border-line bg-surface-2 object-cover"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        )}
        <Button type="submit" loading={adding}>
          {!adding && <Plus className="h-4 w-4" aria-hidden="true" />}
          {adding ? 'Adding…' : 'Add to slider'}
        </Button>
      </form>

      {loading && items.length === 0 ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-7 w-7 animate-spin text-accent-text" aria-label="Loading slider images" />
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3"
            >
              <div className="hidden shrink-0 text-muted sm:block">
                <GripVertical className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="w-6 shrink-0 font-mono text-sm text-muted">{index + 1}</span>
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                <img
                  src={item.image_url}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-ink">{item.image_url}</p>
                {item.label && <p className="text-xs text-muted">{item.label}</p>}
              </div>
              <div className="flex shrink-0 items-center">
                <button
                  type="button"
                  onClick={() => swap(index, -1)}
                  disabled={index === 0}
                  aria-label="Move image up"
                  className="p-1.5 text-muted transition-colors hover:text-ink disabled:opacity-30"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => swap(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label="Move image down"
                  className="p-1.5 text-muted transition-colors hover:text-ink disabled:opacity-30"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete slider image"
                  className="p-2 text-danger transition-colors hover:bg-danger/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="rounded-panel border border-dashed border-line py-12 text-center text-muted">
              <SlidersHorizontal className="mx-auto mb-2 h-8 w-8 opacity-50" aria-hidden="true" />
              <p>No slider images yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
