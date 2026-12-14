export default function IconButton({
  label,
  className = '',
  children,
  variant = 'default',
  ...props
}) {
  const variants = {
    default: 'border-line bg-surface/80 text-ink hover:border-line-strong hover:bg-surface-2',
    ghost: 'border-transparent bg-transparent text-ink hover:bg-surface-2',
    dark: 'border-white/20 bg-black/30 text-white backdrop-blur hover:bg-black/50',
  };

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-40 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
