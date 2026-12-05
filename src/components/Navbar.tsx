import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { buildGeneralBookingUrl, buildServiceBookingUrl, formatGhs } from '../lib/whatsapp';
import { PageRoute } from '../types/barbershop';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const { siteConfig, visibleServices } = useShop();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const generalWhatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(route, hash);
  };

  const navLinkClass = (route: PageRoute) =>
    `nav-link-underline text-sm font-medium tracking-[0.01em] transition-colors duration-250 whitespace-nowrap shrink-0 py-1 ${
      currentRoute === route
        ? 'text-[#111111]'
        : 'text-[#555555] hover:text-[#111111]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b transition-all duration-300 ${
        isScrolled ? 'border-[#E2E2E2] shadow-[0_6px_24px_-12px_rgba(17,17,17,0.12)]' : 'border-[#EAEAEA]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-bold text-base sm:text-lg tracking-tight text-[#111111] whitespace-nowrap shrink-0 truncate max-w-[200px] sm:max-w-[260px] transition-opacity duration-200 hover:opacity-80"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {siteConfig.businessName}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <a
            href="/"
            data-active={currentRoute === '/'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={navLinkClass('/')}
          >
            Home
          </a>
          <a
            href="/about"
            data-active={currentRoute === '/about'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={navLinkClass('/about')}
          >
            About
          </a>

          {/* Services with Dropdown Menu */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <a
                href="/services"
                data-active={currentRoute === '/services'}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('/services');
                }}
                className={navLinkClass('/services')}
              >
                Services
              </a>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={servicesDropdownOpen}
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className="p-1 text-[#555555] hover:text-[#111111] transition-colors duration-200 cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-250 ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white border border-[#EAEAEA] shadow-lg py-2">
                    <button
                      type="button"
                      onClick={() => handleLinkClick('/services')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#C9A45C] hover:bg-[#F7F7F7] transition-colors duration-200 cursor-pointer"
                    >
                      All Barbering Services
                    </button>
                    <div className="my-1 border-t border-[#EAEAEA]" />
                    {visibleServices.map((svc) => (
                      <a
                        key={svc.id}
                        href={buildServiceBookingUrl(
                          siteConfig.whatsappNumber,
                          siteConfig.businessName,
                          svc.name
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setServicesDropdownOpen(false)}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-[#111111] hover:bg-[#F7F7F7] transition-colors duration-200"
                      >
                        <span className="truncate">{svc.name}</span>
                        <span className="text-xs font-semibold text-[#C9A45C] tabular-nums whitespace-nowrap shrink-0">
                          {formatGhs(svc.priceGhs)}
                        </span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/gallery"
            data-active={currentRoute === '/gallery'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/gallery');
            }}
            className={navLinkClass('/gallery')}
          >
            Gallery
          </a>
          <a
            href="/contact"
            data-active={currentRoute === '/contact'}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={navLinkClass('/contact')}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action & Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-motion inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#25D366] text-[#111111] text-xs sm:text-sm font-semibold hover:brightness-95 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Book on WhatsApp</span>
            <span className="sm:hidden">Book</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#111111] hover:bg-[#F7F7F7] transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="lg:hidden bg-white border-t border-[#EAEAEA] overflow-hidden"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-4 space-y-1">
              {(
                [
                  { label: 'Home', route: '/' },
                  { label: 'About Us', route: '/about' },
                  { label: 'Services & Pricing', route: '/services' },
                  { label: 'Gallery', route: '/gallery' },
                  { label: 'Contact', route: '/contact' },
                ] as { label: string; route: PageRoute }[]
              ).map((item, index) => (
                <motion.a
                  key={item.route}
                  href={item.route}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: index * 0.04, ease: EDITORIAL_EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`block px-3 py-3 text-base font-medium transition-colors duration-200 ${
                    currentRoute === item.route
                      ? 'bg-[#F7F7F7] text-[#111111] font-semibold'
                      : 'text-[#555555] hover:bg-[#F7F7F7] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}

              <div className="pt-3 border-t border-[#EAEAEA]">
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-motion flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#25D366] text-[#111111] text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Book Appointment on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
