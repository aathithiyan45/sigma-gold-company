/**
 * Slim seamless marquee announcement strip fixed at the very top of the site.
 * Uses a pure CSS loop (instead of the deprecated <marquee> element),
 * pauses on hover, and respects prefers-reduced-motion.
 */
const repeatCount = 4;

function MarqueePhrase() {
  return (
    <span className="inline-flex items-center gap-16 px-8 font-heading text-sm font-semibold italic tracking-[0.04em] whitespace-nowrap text-maroon-deep sm:text-base">
      <span>
        Every{' '}
        <span className="animate-gold-sheen bg-gradient-to-r from-gold-dark via-gold to-gold-dark bg-clip-text text-transparent">
          milligram
        </span>{' '}
        deserves its{' '}
        <span className="animate-gold-sheen bg-gradient-to-r from-gold-dark via-gold to-gold-dark bg-clip-text text-transparent">
          value
        </span>
      </span>
      <span className="text-xs text-gold-dark" aria-hidden="true">
        &#10022;
      </span>
    </span>
  );
}

export function TopBar() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-50 flex h-10 items-center overflow-hidden border-b border-gold/40 bg-ivory"
      role="region"
      aria-label="Brand announcement"
    >
      <div className="animate-marquee">
        {Array.from({ length: repeatCount }).map((_, index) => (
          <MarqueePhrase key={`first-${index}`} />
        ))}
        {Array.from({ length: repeatCount }).map((_, index) => (
          <span key={`second-${index}`} aria-hidden="true">
            <MarqueePhrase />
          </span>
        ))}
      </div>
    </div>
  );
}
