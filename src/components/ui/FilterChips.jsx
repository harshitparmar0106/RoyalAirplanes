export default function FilterChips({ options, value, onChange, label, className = '' }) {
  return (
    <div className={className}>
      {label && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">{label}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-2'
              }`}
            >
              {option.label}
              {typeof option.count === 'number' && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-canvas/20 text-canvas' : 'bg-surface-2 text-muted'
                  }`}
                >
                  {option.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
