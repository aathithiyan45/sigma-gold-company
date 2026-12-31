import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  FileText,
  Landmark,
  Lock,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { company } from '@/data/company';
import { goldRatesData } from '@/data/goldRates';
import { formatInr } from '@/utils/currency';
import type { LucideIcon } from 'lucide-react';

interface TrustPillar {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: 'maroon' | 'gold';
}

const trustPillars: TrustPillar[] = [
  {
    title: 'Scientific Purity Testing',
    description:
      'Non-destructive karat verification performed openly right in front of you before valuation.',
    icon: BadgeCheck,
    tone: 'maroon',
  },
  {
    title: 'Accurate Weighing',
    description:
      'Calibrated precision weighing so every single milligram of your gold is accounted for fairly.',
    icon: Scale,
    tone: 'gold',
  },
  {
    title: 'Zero Hidden Deductions',
    description:
      'Clear per-gram breakdown shared upfront before you decide to proceed with the sale.',
    icon: FileText,
    tone: 'maroon',
  },
  {
    title: 'Fast 15-Minute Process',
    description:
      'Streamlined evaluation designed to respect your time with minimal waiting and clear steps.',
    icon: Clock,
    tone: 'gold',
  },
  {
    title: 'Instant Payout Options',
    description:
      'Prompt settlement via direct bank transfer or cash payout once you approve the final quote.',
    icon: Landmark,
    tone: 'gold',
  },
  {
    title: 'Safe & Confidential',
    description:
      'Discreet, professional handling of your gold and personal details in a secure environment.',
    icon: Lock,
    tone: 'maroon',
  },
  {
    title: 'Trusted Brand Standards',
    description:
      'Built on fairness, honest communication, and respectful service for every customer visit.',
    icon: ShieldCheck,
    tone: 'gold',
  },
  {
    title: 'Direct Support Anytime',
    description:
      'Speak directly with our team over phone or WhatsApp for rate enquiries before you visit.',
    icon: MessageCircle,
    tone: 'maroon',
  },
];

/**
 * Temporary Phase 1 landing page demonstrating brand colours,
 * typography hierarchy, and reusable button variants.
 */
export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero banner */}
      <section className="bg-maroon-gradient relative overflow-hidden text-ivory">
        <Container size="wide" className="relative z-10">
          <div className="flex min-h-[86svh] flex-col justify-center gap-6 pt-36 pb-8 lg:max-w-[54%] lg:pt-40 lg:pb-20">
            {/* Top tagline */}
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-champagne sm:text-sm">
              India&apos;s No. 1 Most Trusted Gold Buying Company
            </p>

            {/* Caption */}
            <div className="flex flex-col gap-3">
              <h1 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
                Every Milligram <span className="text-gold-champagne">Deserves Its Value</span>
              </h1>

              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-normal tracking-[0.02em] text-ivory/85 sm:text-base">
                <span>Trusted</span>
                <span className="text-xs text-gold-champagne" aria-hidden="true">
                  &#10022;
                </span>
                <span>Transparent</span>
                <span className="text-xs text-gold-champagne" aria-hidden="true">
                  &#10022;
                </span>
                <span>BIS-Certified</span>
                <span className="text-xs text-gold-champagne" aria-hidden="true">
                  &#10022;
                </span>
                <span>Finished in 15 mins</span>
              </p>
            </div>

            {/* Today's indicative gold rate strip */}
            <div className="w-full max-w-lg rounded-2xl border border-gold/35 bg-maroon-deep/55 p-4 shadow-[0_10px_28px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory/15 pb-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-champagne">
                  Today&apos;s Gold Price (Reference)
                </span>
                <span className="text-[11px] text-ivory/70">Indicative only</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {goldRatesData.entries.map((entry) => (
                  <div
                    key={entry.purity}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
                  >
                    <p className="font-display text-xs font-bold tracking-[0.12em] text-gold-champagne">
                      {entry.purity} Gold
                    </p>
                    <p className="mt-1 text-sm font-bold text-ivory sm:text-base">
                      {entry.ratePerGramInr !== null
                        ? `${formatInr(entry.ratePerGramInr)}/g`
                        : 'Pending'}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/services">
                <Button variant="secondary" size="lg" className="font-bold">
                  Our Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              {company.phoneHref ? (
                <a
                  href={`tel:${company.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-gold-champagne/80 px-7 py-3.5 text-base font-bold text-gold-champagne transition-colors duration-200 hover:bg-gold/15"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{company.phoneDisplay}</span>
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-gold-champagne/80 px-7 py-3.5 text-base font-bold text-gold-champagne transition-colors duration-200 hover:bg-gold/15"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Us</span>
                </Link>
              )}
            </div>
          </div>
        </Container>

        <div className="pointer-events-none flex justify-end lg:absolute lg:right-0 lg:bottom-0 lg:top-0 lg:flex lg:items-end">
          <img
            src="/logo/image-Photoroom%20(1).png"
            alt="Traditional gold jewellery showcase"
            className="h-[460px] w-auto origin-bottom-right translate-y-1 object-contain object-right-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[540px] lg:h-full lg:scale-[1.08] lg:translate-y-2"
          />
        </div>
      </section>

      {/* Why Choose SIGMA */}
      <section className="bg-ivory py-20 sm:py-28">
        <Container size="wide">
          <SectionHeading
            subtitle="Why Choose SIGMA"
            title="Transparent Gold Buying, Built on Trust"
            description="Every step is designed to give you clarity, accuracy, and peace of mind when turning your gold into instant value."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {trustPillars.map((item) => {
              const Icon = item.icon;
              const isMaroon = item.tone === 'maroon';

              return (
                <article
                  key={item.title}
                  className="group flex flex-col gap-5 rounded-[var(--radius-lg)] border border-border-warm bg-surface p-7 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[var(--shadow-card)] sm:p-8"
                >
                  <div
                    className={[
                      'flex h-12 w-12 items-center justify-center rounded-xl transition-colors',
                      isMaroon
                        ? 'bg-maroon text-gold-champagne'
                        : 'bg-gold-champagne/35 text-maroon-deep ring-1 ring-gold/50',
                    ].join(' ')}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-heading text-lg font-semibold leading-snug text-maroon-deep">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Typography preview */}
      <section className="border-y border-border-warm bg-surface py-14 sm:py-16">
        <Container size="default">
          <SectionHeading
            subtitle="Typography System"
            title="Display, Editorial & UI Typefaces"
            description="Loaded via Google Fonts with reliable serif and sans-serif fallbacks."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-[var(--radius-lg)] border border-border-warm bg-ivory/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Display Heading — Cinzel
              </p>
              <p className="mt-2 font-display text-3xl font-semibold text-maroon-deep">
                Trust &amp; Clarity in Every Gram
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-warm bg-ivory/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Section Heading — Playfair Display
              </p>
              <p className="mt-2 font-heading text-3xl font-semibold text-maroon-deep">
                Transparent Gold Evaluation
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-warm bg-ivory/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Body Text — Plus Jakarta Sans
              </p>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                Clean, legible typography built for financial clarity, rate tables, calculators, and
                mobile-first enquiry forms.
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border-warm bg-ivory/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Tamil Text — Noto Sans Tamil
              </p>
              <p className="mt-2 font-tamil text-base leading-relaxed text-ink">
                நம்பகமான மற்றும் வெளிப்படையான தங்கம் கொள்முதல் சேவை.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Reusable button variants preview */}
      <section className="py-14 sm:py-16">
        <Container size="default">
          <SectionHeading
            subtitle="Reusable Components"
            title="Button Variants & Sizes"
            description="Strongly typed Button component supporting primary, secondary, outline, and ghost variants."
          />

          <div className="mt-8 rounded-[var(--radius-lg)] border border-border-warm bg-surface p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border-warm pt-6">
              <Button variant="primary" size="sm">
                Small
              </Button>
              <Button variant="primary" size="md">
                Medium
              </Button>
              <Button variant="primary" size="lg">
                Large
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
