import React from 'react';
import { Award, Scissors, ShieldCheck } from 'lucide-react';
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

export function AboutPage() {
  const { siteConfig, barbers } = useShop();
  const whatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  return (
    <div className="bg-white">
      {/* A. About the Barbershop */}
      <section className="border-b border-[#EAEAEA] py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <HeroEntrance delay={0.05} duration={0.72} yOffset={16}>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-[#C9A45C]" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
                  About Us · {siteConfig.locationSummary}
                </p>
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.14} duration={0.78} yOffset={20}>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight mb-6">
                About {siteConfig.businessName}
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.24} duration={0.78} yOffset={18}>
              <p className="text-base sm:text-lg text-[#555555] leading-relaxed">
                {siteConfig.aboutIntro}
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* B. Our Mission */}
      <section className="bg-[#F7F7F7] border-b border-[#EAEAEA] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                Our Mission
              </p>
              <p className="text-xl sm:text-2xl font-bold text-[#111111] leading-snug">
                {siteConfig.missionStatement}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* C. Meet Our Barbers */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                The Team
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Meet Our Barbers
              </h2>
            </div>
          </Reveal>

          <StaggerGroup staggerInterval={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {barbers.map((barber) => (
              <StaggerItem key={barber.id} className="flex">
                <article className="service-card-motion w-full bg-white border border-[#EAEAEA] flex flex-col">
                  <div className="aspect-[3/4] bg-[#F7F7F7] overflow-hidden border-b border-[#EAEAEA]">
                    <ResilientImage
                      src={barber.imageUrl}
                      alt={`${barber.name} — ${barber.specialty}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#111111] mb-1">{barber.name}</h3>
                    <p className="text-xs font-semibold text-[#C9A45C] mb-3">{barber.specialty}</p>
                    <p className="text-sm text-[#555555] leading-relaxed">{barber.bio}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* D. Why Customers Choose Us */}
      <section className="bg-[#F7F7F7] border-y border-[#EAEAEA] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold text-[#111111] mb-8">Why Customers Choose Us</h2>
          </Reveal>
          <StaggerGroup staggerInterval={0.11} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-6 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <Scissors className="w-6 h-6 text-[#C9A45C] mb-4" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#111111] mb-2">Skilled Barbers</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Experienced grooming specialists focused on clean fades, crisp line-ups, and steady precision.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-6 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <ShieldCheck className="w-6 h-6 text-[#C9A45C] mb-4" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#111111] mb-2">Clean Environment</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Sanitized clippers, fresh blades, clean towels, and an orderly studio for every client.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="h-full bg-white border border-[#EAEAEA] p-6 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-14px_rgba(17,17,17,0.12)]">
                <Award className="w-6 h-6 text-[#C9A45C] mb-4" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#111111] mb-2">Quality Results</h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Every cut is tailored to your preference so you leave looking sharp and confident.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* E. WhatsApp CTA */}
      <section className="py-16">
        <Reveal yOffset={20} className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-4">
            Book Your Next Cut in Seconds
          </h2>
          <p className="text-sm sm:text-base text-[#555555] mb-7">
            Message us directly on WhatsApp to reserve your preferred barber and time.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-motion inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Book on WhatsApp</span>
          </a>
        </Reveal>
      </section>
    </div>
  );
}
