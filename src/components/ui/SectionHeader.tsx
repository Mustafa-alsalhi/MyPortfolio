interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'start',
}: SectionHeaderProps) {
  const alignmentClass =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-start max-w-3xl';

  return (
    <div className={`mb-10 sm:mb-12 ${alignmentClass}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-600 dark:text-sky-400">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-sky-500"
        />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
