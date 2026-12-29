export interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  align = 'left',
  as: HeadingTag = 'h2',
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isLight = tone === 'light';

  return (
    <div
      className={[
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center' : 'items-start',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {subtitle ? (
        <span
          className={[
            'text-xs font-semibold uppercase tracking-[0.2em]',
            isLight ? 'text-gold-champagne' : 'text-gold-dark',
          ].join(' ')}
        >
          {subtitle}
        </span>
      ) : null}

      <HeadingTag
        className={[
          HeadingTag === 'h1'
            ? 'font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight'
            : 'font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight',
          isLight ? 'text-ivory' : 'text-maroon-deep',
        ].join(' ')}
      >
        {title}
      </HeadingTag>

      <div
        className={['h-0.5 w-16 rounded-full', isLight ? 'bg-gold' : 'bg-gold-dark'].join(' ')}
        aria-hidden="true"
      />

      {description ? (
        <p
          className={[
            'max-w-2xl text-sm sm:text-base leading-relaxed',
            isLight ? 'text-ivory/85' : 'text-ink-muted',
          ].join(' ')}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
