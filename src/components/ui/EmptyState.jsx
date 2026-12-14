import { SearchX } from 'lucide-react';

export default function EmptyState({ icon: Icon = SearchX, title, description, action, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-panel border border-dashed border-line bg-surface/50 px-6 py-16 text-center ${className}`}>
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-muted">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-muted">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
