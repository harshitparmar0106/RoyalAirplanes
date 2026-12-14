import { useId } from 'react';

const fieldBase =
  'w-full rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 disabled:cursor-not-allowed disabled:opacity-60';

function FieldShell({ id, label, hint, error, children }) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-ink">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

function describedBy(id, error, hint) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function Input({ label, hint, error, id, className = '', ...props }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error}>
      <input
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, error, hint)}
        className={`${fieldBase} ${error ? 'border-danger' : ''} ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({ label, hint, error, id, className = '', rows = 5, ...props }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error}>
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, error, hint)}
        className={`${fieldBase} resize-y ${error ? 'border-danger' : ''} ${className}`}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({ label, hint, error, id, className = '', children, ...props }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldShell id={fieldId} label={label} hint={hint} error={error}>
      <select
        id={fieldId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(fieldId, error, hint)}
        className={`${fieldBase} appearance-none ${error ? 'border-danger' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
