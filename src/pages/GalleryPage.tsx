import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal';
import {
  HeroEntrance,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useShop } from '../context/ShopContext';
import { buildGeneralBookingUrl } from '../lib/whatsapp';

export function GalleryPage() {
  const { siteConfig, gallery } = useShop();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const generalWhatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAEAEA] py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <HeroEntrance delay={0.05} duration={0.72} yOffset={16}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#C9A45C]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
                Photo Gallery
              </p>
            </div>
          </HeroEntrance>
          <HeroEntrance delay={0.14} duration={0.78} yOffset={20}>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight mb-4">
              Our Cuts &amp; Barbershop
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.24} duration={0.78} yOffset={18}>
            <p className="text-base text-[#555555] max-w-2xl leading-relaxed">
              Click any photograph to view it larger. See skin fades, hairline work, beard shaping,
              taper cuts, and our Tamale studio.
            </p>
          </HeroEntrance>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {gallery.length === 0 ? (
            <div className="bg-[#F7F7F7] border border-[#EAEAEA] p-10 text-center">
              <p className="text-sm text-[#555555]">Gallery photos will appear here soon.</p>
            </div>
          ) : (
            <StaggerGroup staggerInterval={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, idx) => (
                <StaggerItem key={item.id}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group w-full text-left bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.14)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.category}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 right-3 w-9 h-9 bg-white/95 text-[#111111] flex items-center justify-center opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="px-4 py-3 bg-white border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#111111] truncate">
                        {item.title}
                      </span>
                      <span className="text-xs text-[#555555] whitespace-nowrap shrink-0">
                        {item.category}
                      </span>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}

          {/* WhatsApp Booking CTA */}
          <Reveal>
            <div className="mt-14 bg-[#F7F7F7] border border-[#EAEAEA] p-8 sm:p-10 text-center">
              <h2 className="text-2xl font-bold text-[#111111] mb-3">
                Like What You See?
              </h2>
              <p className="text-sm sm:text-base text-[#555555] mb-6 max-w-lg mx-auto">
                Book your next cut directly on WhatsApp and let our barbers take care of your look.
              </p>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-motion inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <LightboxModal
        items={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
