import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { ShopProvider, useShop } from './context/ShopContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PageRoute } from './types/barbershop';

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/about' ||
    clean === '/services' ||
    clean === '/gallery' ||
    clean === '/contact' ||
    clean === '/admin'
  ) {
    return clean;
  }
  return '/';
}

function AppShell() {
  const { siteConfig } = useShop();
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Update per-page SEO title and description dynamically
  useEffect(() => {
    const name = siteConfig.businessName;
    const seoMap: Record<PageRoute, { title: string; desc: string }> = {
      '/': {
        title: `${name} – Sharp Cuts & Grooming in Tamale, Ghana`,
        desc: `Book professional haircuts, skin fades, and beard trims at ${name} in Tamale. View GH₵ prices and book on WhatsApp in seconds.`,
      },
      '/about': {
        title: `About Us | ${name} – Tamale Barbershop`,
        desc: `Meet the skilled barbers behind ${name} in Tamale, Northern Region, Ghana.`,
      },
      '/services': {
        title: `Services & Prices (GH₵) | ${name} – Tamale`,
        desc: `Explore haircut, fade, beard trim, kids cut, dye, and home service prices in GH₵ at ${name}. Book instantly on WhatsApp.`,
      },
      '/gallery': {
        title: `Photo Gallery | ${name} – Tamale Haircuts & Fades`,
        desc: `Browse fresh haircuts, skin fades, beard trims, and studio photos from ${name} in Tamale.`,
      },
      '/contact': {
        title: `Contact & Directions | ${name} – Tamale, Ghana`,
        desc: `Find opening hours, directions in Tamale, phone contact, and WhatsApp enquiry form for ${name}.`,
      },
      '/admin': {
        title: `Owner Settings | ${name}`,
        desc: `Owner settings portal for ${name}.`,
      },
    };

    const meta = seoMap[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.desc);
    }
  }, [route, siteConfig.businessName]);

  const navigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute + (hash ? `#${hash}` : ''));
    }
    setRoute(nextRoute);
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  if (route === '/admin') {
    return <AdminPage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            {route === '/' && <HomePage onNavigate={navigate} />}
            {route === '/about' && <AboutPage />}
            {route === '/services' && <ServicesPage />}
            {route === '/gallery' && <GalleryPage />}
            {route === '/contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <ShopProvider>
          <AppShell />
        </ShopProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
}
