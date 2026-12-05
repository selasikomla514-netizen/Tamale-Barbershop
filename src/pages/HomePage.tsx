import React, { useState } from 'react';
import { ArrowRight, Award, Clock, MapPin, Phone, Scissors, ShieldCheck, Star } from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal';
import {
  HeroEntrance,
  HeroImageReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useShop } from '../context/ShopContext';
import { HERO_IMAGE_URL } from '../data/defaults';
import {
  buildGeneralBookingUrl,
  buildServiceBookingUrl,
  formatGhs,
  formatTelHref,
} from '../lib/whatsapp';
import { PageRoute } from '../types/barbershop';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { siteConfig, popularServices, gallery, testimonials } = useShop();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const generalWhatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );
  const previewGallery = gallery.slice(0, 6);
  const displayTestimonials = testimonials.slice(0, 3);

  return (
    <div>
      {/* A. Hero Section */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <HeroEntrance delay={0.05} duration={0.72} yOffset={16}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-[2px] bg-[#C9A45C]" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-medium text-[#555555]">
                    Professional Barbershop | {siteConfig.locationSummary}
                  </p>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.14} duration={0.78} yOffset={20}>
                <h1
                  className="text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight leading-[1.12] mb-6"
                  style={{ textWrap: 'balance' }}
                >
                  Sharp Cuts. Clean Look. Every Time.
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.24} duration={0.78} yOffset={20}>
                <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl mb-8">
                  Experience professional haircuts, clean fades, and expert grooming services in
                  Tamale. Quality service, fresh styles, and a look you&apos;ll love.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.34} duration={0.78} yOffset={18}>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a
                    href={generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-motion inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95 whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Book on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="btn-motion group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#2B2B2B] whitespace-nowrap cursor-pointer"
                  >
                    <span>View Services &amp; Prices</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#C9A45C] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </HeroEntrance>
            </div>

            <div className="lg:col-span-6">
              <HeroImageReveal className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[420px] bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden">
                <ResilientImage
                  src={HERO_IMAGE_URL}
                  alt={`Master barber cutting hair at ${siteConfig.businessName} in Tamale`}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </HeroImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* B. Popular Services (Exactly 3) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                  Popular Services
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                  Clear Prices. Instant WhatsApp Booking.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#555555] transition-colors duration-200 whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <span>View All Services &amp; Prices</span>
                <ArrowRight
                  className="w-4 h-4 text-[#C9A45C] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <StaggerGroup staggerInterval={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularServices.map((service) => (
              <StaggerItem key={service.id} className="flex">
                <article className="service-card-motion w-full bg-white border border-[#EAEAEA] flex flex-col justify-between">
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
                        <h3 className="text-lg font-bold text-[#111111]">{service.name}</h3>
                        <span className="text-base font-bold text-[#C9A45C] tabular-nums whitespace-nowrap shrink-0">
                          {formatGhs(service.priceGhs)}
                        </span>
                      </div>
                      <p className="text-sm text-[#555555] leading-relaxed">{service.description}</p>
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
                      <span>Book on WhatsApp</span>
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* C. Why Choose Us? (3 Benefits) */}
      <section className="bg-[#F7F7F7] py-16 lg:py-20 border-y border-[#EAEAEA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                Why Choose Us
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Built on Precision, Hygiene &amp; Consistency
              </h2>
            </div>
          </Reveal>

          <StaggerGroup staggerInterval={0.11} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-7 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <div className="flex items-center justify-between mb-5">
                  <Scissors className="w-6 h-6 text-[#C9A45C]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#999999] tabular-nums">01</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-2">Skilled Barbers</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Professional grooming and attention to detail.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-7 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <div className="flex items-center justify-between mb-5">
                  <ShieldCheck className="w-6 h-6 text-[#C9A45C]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#999999] tabular-nums">02</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-2">Clean Environment</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  A comfortable and hygienic barbershop experience.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-7 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <div className="flex items-center justify-between mb-5">
                  <Award className="w-6 h-6 text-[#C9A45C]" aria-hidden="true" />
                  <span className="text-xs font-semibold text-[#999999] tabular-nums">03</span>
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-2">Quality Results</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Fresh cuts and styles tailored to your preference.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* D. Gallery Preview (6 Photos) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                  Our Work
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                  Fresh Cuts &amp; Clean Studio
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#555555] transition-colors duration-200 whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                <span>View Full Gallery</span>
                <ArrowRight
                  className="w-4 h-4 text-[#C9A45C] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <StaggerGroup staggerInterval={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewGallery.map((item, idx) => (
              <StaggerItem key={item.id}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full text-left bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.14)]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="px-4 py-3 bg-white border-t border-[#EAEAEA] flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111111] truncate">{item.title}</span>
                    <span className="text-xs text-[#555555] whitespace-nowrap shrink-0">
                      {item.category}
                    </span>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* E. Customer Testimonials (3 Static Reviews) */}
      <section className="bg-[#F7F7F7] py-16 lg:py-20 border-y border-[#EAEAEA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                Client Reviews
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Trusted Across Tamale
              </h2>
            </div>
          </Reveal>

          <StaggerGroup staggerInterval={0.11} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayTestimonials.map((review) => (
              <StaggerItem key={review.id} className="flex">
                <blockquote className="w-full bg-white border border-[#EAEAEA] p-7 flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_12px_24px_-16px_rgba(17,17,17,0.1)]">
                  <div>
                    <div className="flex items-center gap-1 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx < review.rating
                              ? 'text-[#C9A45C] fill-[#C9A45C]'
                              : 'text-[#DDDDDD]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#555555] leading-relaxed mb-6">
                      &ldquo;{review.reviewText}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-[#EAEAEA]">
                    <cite className="not-italic text-sm font-bold text-[#111111]">
                      {review.customerName}
                    </cite>
                  </footer>
                </blockquote>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* F. WhatsApp Call-to-Action */}
      <section className="bg-[#111111] text-white py-16 lg:py-20">
        <Reveal yOffset={20} className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-10 h-[2px] bg-[#C9A45C] mx-auto mb-6" aria-hidden="true" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Ready for a Fresh Cut?
          </h2>
          <p className="text-base text-[#CCCCCC] mb-8 max-w-xl mx-auto">
            Get your next haircut booked quickly through WhatsApp.
          </p>
          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-motion inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Book Your Appointment</span>
          </a>
        </Reveal>
      </section>

      {/* G. Opening Hours and Location Preview */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border border-[#EAEAEA] bg-[#F7F7F7] p-8 sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                  Opening Hours
                </p>
                <h2 className="text-2xl font-bold text-[#111111] mb-5">When We&apos;re Open</h2>
                <div className="space-y-3 text-sm text-[#555555]">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-medium text-[#111111]">{siteConfig.weekdayHours}</p>
                      <p className="font-medium text-[#111111]">{siteConfig.sundayHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                  Location &amp; Contact
                </p>
                <h2 className="text-2xl font-bold text-[#111111] mb-5">Visit Us in Tamale</h2>
                <div className="space-y-3 text-sm text-[#555555] mb-6">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{siteConfig.locationSummary}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" aria-hidden="true" />
                    <a
                      href={formatTelHref(siteConfig.phone)}
                      className="font-semibold text-[#111111] hover:text-[#C9A45C] transition-colors duration-200 tabular-nums"
                    >
                      {siteConfig.phone}
                    </a>
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={generalWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-motion inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="btn-motion inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#2B2B2B] cursor-pointer"
                  >
                    <span>Location &amp; Directions</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LightboxModal
        items={previewGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
