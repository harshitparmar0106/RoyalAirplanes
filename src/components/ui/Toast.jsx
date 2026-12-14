import { CheckCircle2, X, XCircle } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  const isError = type === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`fixed right-4 top-4 z-[60] flex max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl animate-fade-up ${
        isError
          ? 'border-danger/30 bg-surface text-danger'
          : 'border-success/30 bg-surface text-success'
      }`}
    >
      {isError ? (
        <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      )}
      <p className="flex-1 text-sm font-medium text-ink">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-muted transition-colors hover:text-ink"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
