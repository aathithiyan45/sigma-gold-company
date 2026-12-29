import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function PrivacyPolicy() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="narrow">
        <SectionHeading
          as="h1"
          subtitle="Legal"
          title="Privacy Policy"
          description="Placeholder page for client-approved privacy policy content. This frontend website does not store customer form submissions on any server."
        />
      </Container>
    </section>
  );
}
