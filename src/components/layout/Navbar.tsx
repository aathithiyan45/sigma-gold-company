import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { company } from '@/data/company';
import { primaryNavigation } from '@/data/navigation';

/**
 * Floating liquid-glass navigation bar with no solid outer background.
 * Uses frosted translucent maroon glass with a specular highlight so text stays
 * legible over both the hero banner and light ivory sections while scrolling.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const hasPhone = Boolean(company.phoneHref);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[50px] z-40 px-3 sm:top-[54px] sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-7xl rounded-2xl border border-white/20 bg-maroon-deep/50 px-4 shadow-[0_12px_36px_rgba(56,4,3,0.32),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl backdrop-saturate-150 sm:px-6">
        <div className="flex h-[74px] items-center justify-between gap-4">
          {/* Brand lockup */}
          <NavLink
            to="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-2.5 text-ivory no-underline"
            aria-label={`${company.name} — Home`}
          >
            <img
              src={company.logoPath}
              alt={`${company.shortName} eagle emblem`}
              className="h-11 w-auto object-contain sm:h-12"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-[0.14em] text-ivory sm:text-xl">
                {company.shortName}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-champagne">
                Gold Company
              </span>
            </div>
          </NavLink>

          {/* Desktop navigation inside inner liquid-glass capsule */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 backdrop-blur-md lg:flex xl:gap-1.5"
          >
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-full px-3.5 py-1.5 text-base font-bold whitespace-nowrap transition-all duration-150',
                    isActive
                      ? 'bg-white/18 text-gold-champagne shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                      : 'text-ivory/90 hover:bg-white/10 hover:text-gold-champagne',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            {hasPhone ? (
              <a
                href={`tel:${company.phoneHref}`}
                className="hidden items-center gap-2 rounded-full border border-gold-champagne/60 bg-maroon px-5 py-2.5 text-sm font-bold whitespace-nowrap text-ivory shadow-[0_6px_18px_rgba(56,4,3,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:bg-gold hover:text-maroon-deep sm:inline-flex"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{company.phoneDisplay}</span>
              </a>
            ) : (
              <Link
                to="/contact"
                className="hidden items-center gap-2 rounded-full border border-gold-champagne/60 bg-maroon px-5 py-2.5 text-sm font-bold whitespace-nowrap text-ivory shadow-[0_6px_18px_rgba(56,4,3,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors hover:bg-gold hover:text-maroon-deep sm:inline-flex"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Us</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-ivory transition-colors hover:bg-white/20 lg:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen ? (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            className="border-t border-white/15 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {primaryNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    [
                      'rounded-xl px-3.5 py-2.5 text-base font-bold transition-colors',
                      isActive
                        ? 'bg-white/15 text-gold-champagne'
                        : 'text-ivory/90 hover:bg-white/10 hover:text-gold-champagne',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-3 flex flex-col gap-2 border-t border-white/15 pt-3">
                <Link
                  to="/gold-rate"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center rounded-full border border-gold-champagne/80 px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-gold hover:text-maroon-deep"
                >
                  Sell Gold
                </Link>
                {hasPhone ? (
                  <a
                    href={`tel:${company.phoneHref}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md py-2 text-sm font-bold text-gold-champagne"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{company.phoneDisplay}</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    onClick={closeMobileMenu}
                    className="inline-flex items-center justify-center gap-2 rounded-md py-2 text-sm font-bold text-gold-champagne"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Us</span>
                  </Link>
                )}
              </div>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
