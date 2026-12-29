import { Outlet, useLocation } from 'react-router-dom';
import { TopBar } from '@/components/layout/TopBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { MobileContactBar } from '@/components/common/MobileContactBar';

export function MainLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-svh flex-col bg-ivory text-ink">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory"
      >
        Skip to main content
      </a>
      <TopBar />
      <Navbar />
      <main id="main-content" className={isHome ? 'flex-1 pt-9' : 'flex-1 pt-36'}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileContactBar />
    </div>
  );
}
