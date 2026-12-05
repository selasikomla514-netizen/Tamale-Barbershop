import React from 'react';
import {
  HeroEntrance,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useShop } from '../context/ShopContext';
import {
  buildGeneralBookingUrl,
  buildServiceBookingUrl,
  formatGhs,
} from '../lib/whatsapp';

export function ServicesPage() {
  const { siteConfig, visibleServices } = useShop();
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
                Barbering Services &amp; Pricing
              </p>
            </div>
          </HeroEntrance>
          <HeroEntrance delay={0.14} duration={0.78} yOffset={20}>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight mb-4">
              Services &amp; Prices (GH₵)
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.24} duration={0.78} yOffset={18}>
            <p className="text-base text-[#555555] max-w-2xl leading-relaxed">
              Choose your service below and tap Book on WhatsApp to send your booking request
              immediately.
            </p>
          </HeroEntrance>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {visibleServices.length === 0 ? (
            <div className="bg-[#F7F7F7] border border-[#EAEAEA] p-10 text-center">
              <p className="text-base font-semibold text-[#111111] mb-2">
                No services are currently listed.
              </p>
              <p className="text-sm text-[#555555] mb-6">
                Please contact us directly on WhatsApp for pricing and availability.
              </p>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-motion inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-[#111111] text-sm font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          ) : (
            <StaggerGroup staggerInterval={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleServices.map((service) => (
                <StaggerItem key={service.id} className="flex">
                  <article
                    id={service.id}
                    className="service-card-motion w-full bg-white border border-[#EAEAEA] flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-[#F7F7F7] overflow-hidden border-b border-[#EAEAEA]">
                        <ResilientImage
                          src={service.imageUrl}
                          alt={service.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                          <h2 className="text-lg font-bold text-[#111111]">{service.name}</h2>
                          <span className="text-base font-bold text-[#C9A45C] tabular-nums whitespace-nowrap shrink-0">
                            {formatGhs(service.priceGhs)}
                          </span>
                        </div>
                        <p className="text-sm text-[#555555] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <a
                        href={buildServiceBookingUrl(
                          siteConfig.whatsappNumber,
                          siteConfig.businessName,
                          service.name
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-motion flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Book This Service on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>
    </div>
  );
}
