const TONES = {
  neutral: 'border-line bg-surface-2 text-ink',
  accent: 'border-accent/30 bg-accent/10 text-accent-text',
  success: 'border-success/30 bg-success/10 text-success',
  danger: 'border-danger/30 bg-danger/10 text-danger',
  secondary: 'border-secondary/30 bg-secondary/10 text-secondary',
};

export default function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StockBadge({ availability, className = '' }) {
  if (availability === 'out_of_stock') {
    return (
      <Badge tone="danger" className={className}>
        Out of stock
      </Badge>
    );
  }
  return (
    <Badge tone="success" className={className}>
      In stock
    </Badge>
  );
}
