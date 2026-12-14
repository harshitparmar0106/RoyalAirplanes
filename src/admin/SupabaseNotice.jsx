import { AlertTriangle } from 'lucide-react';

export default function SupabaseNotice({ compact = false }) {
  if (compact) {
    return (
      <p className="flex items-start gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent-text">
        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Supabase is not configured. The public site uses bundled static content.
      </p>
    );
  }

  return (
    <div className="rounded-panel border border-accent/30 bg-accent/5 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
        <div>
          <h3 className="font-semibold text-ink">Supabase is not configured</h3>
          <p className="mt-1 text-sm text-muted">
            Add{' '}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-accent-text">
              VITE_SUPABASE_URL
            </code>{' '}
            and{' '}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-accent-text">
              VITE_SUPABASE_ANON_KEY
            </code>{' '}
            to a <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-accent-text">.env.local</code>{' '}
            file in the project root, then restart the dev server.
          </p>
          <p className="mt-2 text-xs text-muted">
            The public site keeps using the bundled static content until Supabase is configured.
          </p>
        </div>
      </div>
    </div>
  );
}
