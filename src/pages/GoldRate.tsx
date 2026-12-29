import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { goldRatesData } from '@/data/goldRates';

export function GoldRate() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="default">
        <SectionHeading
          as="h1"
          subtitle="Reference Rates"
          title="Gold Rate & Value Estimator"
          description={goldRatesData.sourceNotice}
        />

        <div className="mt-8 rounded-[var(--radius-lg)] border border-border-warm bg-surface p-6 shadow-[var(--shadow-soft)]">
          <p className="text-sm text-ink-muted">Last updated: {goldRatesData.lastUpdatedLabel}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {goldRatesData.entries.map((entry) => (
              <div
                key={entry.purity}
                className="rounded-md border border-border-warm bg-ivory/70 p-4"
              >
                <p className="font-display text-lg font-semibold text-maroon">{entry.purity}</p>
                <p className="text-xs text-ink-muted">{entry.label}</p>
                <p className="mt-2 text-sm font-medium text-ink">
                  {entry.ratePerGramInr !== null ? `₹${entry.ratePerGramInr} / g` : 'Pending input'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
