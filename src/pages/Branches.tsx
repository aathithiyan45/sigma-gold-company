import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function Branches() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="default">
        <SectionHeading
          as="h1"
          subtitle="Locations"
          title="Our Branches"
          description="Placeholder page for verified SIGMA branch locations, operating hours, and directions. Branch details will be added once confirmed by the client."
        />
      </Container>
    </section>
  );
}
