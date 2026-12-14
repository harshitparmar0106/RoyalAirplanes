export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  as: Heading = 'h2',
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
        {eyebrow && <p className="eyebrow text-accent-text">{eyebrow}</p>}
        <Heading className="font-display text-4xl font-semibold leading-[1.05] text-ink md:text-5xl">
          {title}
        </Heading>
        {description && <p className="text-sm leading-relaxed text-muted md:text-base">{description}</p>}
      </div>
      {action}
    </div>
  );
}
