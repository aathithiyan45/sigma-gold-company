import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { company } from '@/data/company';
import { legalNavigation, primaryNavigation } from '@/data/navigation';

/**
 * Placeholder site footer for Phase 1.
 * Uses centralized company configuration so no business info is hardcoded.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gold/30 bg-maroon-deep text-ivory/90">
      <Container size="wide" className="py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src={company.logoPath}
                alt={`${company.shortName} eagle emblem`}
                className="h-14 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold tracking-[0.14em] text-gold-champagne">
                  {company.shortName}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                  Gold Company
                </span>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/75">{company.description}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Quick Links
            </h2>
            <ul className="mt-1 flex flex-col gap-1.5 text-sm">
              {primaryNavigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-ivory/80 transition-colors hover:text-gold-champagne"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2 text-sm text-ivory/80">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Contact (Placeholder)
            </h2>
            <p className="mt-1">Phone: {company.phoneDisplay}</p>
            <p>Email: {company.email}</p>
            <p>
              Address: {company.address.line1}, {company.address.city}, {company.address.state}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            {legalNavigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="transition-colors hover:text-gold-champagne"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
