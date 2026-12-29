import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { company } from '@/data/company';

export function Contact() {
  return (
    <section className="py-16 sm:py-20">
      <Container size="default">
        <SectionHeading
          as="h1"
          subtitle="Get in Touch"
          title="Contact Us"
          description="Placeholder page for the WhatsApp enquiry form, phone contact, and office details. Form validation with React Hook Form and Zod will be implemented in Phase 2."
        />

        <div className="mt-8 rounded-[var(--radius-lg)] border border-border-warm bg-surface p-6 text-sm text-ink shadow-[var(--shadow-soft)]">
          <p>
            <strong>Phone:</strong> {company.phoneDisplay}
          </p>
          <p className="mt-2">
            <strong>Email:</strong> {company.email}
          </p>
          <p className="mt-2">
            <strong>Address:</strong> {company.address.line1}, {company.address.city},{' '}
            {company.address.state}
          </p>
        </div>
      </Container>
    </section>
  );
}
