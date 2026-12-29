import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function About() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="default">
        <SectionHeading
          as="h1"
          subtitle="About SIGMA"
          title="About Us"
          description="Placeholder page for company background, values, and verified credentials. Full content will be implemented in Phase 2."
        />
      </Container>
    </section>
  );
}
