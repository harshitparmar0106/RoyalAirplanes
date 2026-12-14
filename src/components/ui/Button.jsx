import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-accent text-on-accent shadow-sm hover:opacity-90 active:opacity-100 disabled:opacity-50',
  secondary:
    'bg-ink text-canvas hover:opacity-90 disabled:opacity-50',
  outline:
    'border border-line-strong bg-transparent text-ink hover:bg-surface-2 disabled:opacity-50',
  ghost: 'bg-transparent text-ink hover:bg-surface-2 disabled:opacity-50',
  danger: 'bg-danger text-white hover:opacity-90 disabled:opacity-50',
};

const SIZES = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5',
};

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <Tag
      {...(Tag === 'button' ? { type: props.type ?? 'button', disabled: isDisabled } : {})}
      aria-disabled={isDisabled || undefined}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </Tag>
  );
}
