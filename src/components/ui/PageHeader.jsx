import Breadcrumbs from './Breadcrumbs';

export default function PageHeader({ eyebrow, title, description, breadcrumbs, action, children }) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-surface-2/60 pt-24 md:pt-32">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative py-10 md:py-14">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow text-accent-text">{eyebrow}</p>}
            <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.02] text-ink md:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </div>
    </header>
  );
}
