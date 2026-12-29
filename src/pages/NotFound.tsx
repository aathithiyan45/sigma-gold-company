import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';

export function NotFound() {
  return (
    <section className="py-24">
      <Container size="narrow" className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          subtitle="Error 404"
          title="Page Not Found"
          description="The page you are looking for does not exist or may have moved."
        />
        <Link to="/" className="mt-8">
          <Button variant="primary">Return Home</Button>
        </Link>
      </Container>
    </section>
  );
}
