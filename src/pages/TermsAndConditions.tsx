import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function TermsAndConditions() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          subtitle="Legal"
          title="Terms & Conditions"
          description="Placeholder page for client-approved terms and conditions regarding gold evaluation, indicative rate estimates, and service enquiries."
        />
      </Container>
    </section>
  );
}
