import { Loader2, Plane } from 'lucide-react';

export default function RouteFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas text-ink">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface">
        <Plane className="h-6 w-6 text-accent-text" aria-hidden="true" />
      </div>
      <div className="flex items-center gap-2 text-sm font-medium text-muted">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Preparing for takeoff…
      </div>
    </div>
  );
}
