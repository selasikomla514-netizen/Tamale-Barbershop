import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { buildGeneralBookingUrl, formatTelHref } from '../lib/whatsapp';
import { PageRoute } from '../types/barbershop';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { siteConfig, visibleServices } = useShop();
  const whatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  const handleNav = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  const socialItems = [
    { label: 'Instagram', url: siteConfig.instagramUrl },
    { label: 'Facebook', url: siteConfig.facebookUrl },
    { label: 'TikTok', url: siteConfig.tiktokUrl },
  ].filter((item) => item.url.trim().length > 0);

  return (
    <footer className="bg-[#111111] text-white border-t border-[#222222]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10" staggerInterval={0.09}>
          {/* Column 1: Brand */}
          <StaggerItem className="space-y-4">
            <h2
              className="text-lg font-bold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {siteConfig.businessName}
            </h2>
            <p className="text-sm text-[#CCCCCC] leading-relaxed">
              Modern, hygienic barbering in Tamale, Northern Region, Ghana. Sharp cuts, clean fades,
              and quick booking on WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-motion inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-[#111111] text-xs font-semibold hover:brightness-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
          </StaggerItem>

          {/* Column 2: Quick Links */}
          <StaggerItem>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CCCCCC]">
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-white transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-white transition-colors duration-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleNav(e, '/services')} className="hover:text-white transition-colors duration-200">
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => handleNav(e, '/gallery')} className="hover:text-white transition-colors duration-200">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-white transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 3: Services */}
          <StaggerItem>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CCCCCC]">
              {visibleServices.map((svc) => (
                <li key={svc.id}>
                  <a
                    href="/services"
                    onClick={(e) => handleNav(e, '/services')}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {svc.name}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Column 4: Contact & Hours */}
          <StaggerItem className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A45C]">
              Visit &amp; Hours
            </h3>
            <ul className="space-y-3 text-sm text-[#CCCCCC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.locationSummary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                <a href={formatTelHref(siteConfig.phone)} className="hover:text-white transition-colors duration-200 tabular-nums">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors duration-200 break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-xs text-[#CCCCCC]">
                  <p>{siteConfig.weekdayHours}</p>
                  <p>{siteConfig.sundayHours}</p>
                </div>
              </li>
            </ul>

            {socialItems.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#CCCCCC]">
                {socialItems.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C9A45C] underline underline-offset-4 transition-colors duration-200"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </StaggerItem>
        </StaggerGroup>

        <Reveal yOffset={12} duration={0.6}>
          <div className="mt-12 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#999999]">
            <p>
              © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
            </p>
            <a
              href="/admin"
              onClick={(e) => handleNav(e, '/admin')}
              className="text-[#888888] hover:text-[#CCCCCC] transition-colors duration-200"
            >
              Owner Settings
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
