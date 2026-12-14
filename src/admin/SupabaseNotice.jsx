import { AlertTriangle } from 'lucide-react';

export default function SupabaseNotice() {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-amber-200 font-semibold">Supabase is not configured</h3>
          <p className="text-slate-400 text-sm mt-1">
            Add <code className="bg-slate-900 px-1.5 py-0.5 rounded text-cyan-300">VITE_SUPABASE_URL</code> and{' '}
            <code className="bg-slate-900 px-1.5 py-0.5 rounded text-cyan-300">VITE_SUPABASE_ANON_KEY</code> to a{' '}
            <code className="bg-slate-900 px-1.5 py-0.5 rounded text-cyan-300">.env.local</code> file in the project
            root, then restart the dev server.
          </p>
          <p className="text-slate-500 text-xs mt-2">
            The public site keeps using the bundled static content until Supabase is configured.
          </p>
        </div>
      </div>
    </div>
  );
}
