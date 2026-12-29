import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function Services() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="default">
        <SectionHeading
          as="h1"
          subtitle="Our Services"
          title="Gold Buying Services"
          description="Placeholder page for SIGMA gold-buying services, purity testing overview, and customer process. Full content will be implemented in Phase 2."
        />
      </Container>
    </section>
  );
}
