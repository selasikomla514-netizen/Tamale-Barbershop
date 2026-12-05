import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import {
  HeroEntrance,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ShopMap } from '../components/ShopMap';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useShop } from '../context/ShopContext';
import {
  buildEnquiryUrl,
  buildGeneralBookingUrl,
  formatTelHref,
} from '../lib/whatsapp';

export function ContactPage() {
  const { siteConfig } = useShop();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    phoneNumber?: string;
    message?: string;
  }>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const generalWhatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; phoneNumber?: string; message?: string } = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!phoneNumber.trim() || phoneNumber.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please enter your message or booking enquiry.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = buildEnquiryUrl(
      siteConfig.whatsappNumber,
      siteConfig.businessName,
      fullName,
      phoneNumber,
      message
    );
    setSubmittedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const socialChannels = [
    { name: 'Instagram', url: siteConfig.instagramUrl.trim() },
    { name: 'Facebook', url: siteConfig.facebookUrl.trim() },
    { name: 'TikTok', url: siteConfig.tiktokUrl.trim() },
  ];

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAEAEA] py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <HeroEntrance delay={0.05} duration={0.72} yOffset={16}>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#C9A45C]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">
                Contact &amp; Location
              </p>
            </div>
          </HeroEntrance>
          <HeroEntrance delay={0.14} duration={0.78} yOffset={20}>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight mb-4">
              Get in Touch
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.24} duration={0.78} yOffset={18}>
            <p className="text-base text-[#555555] max-w-2xl leading-relaxed">
              All appointments and enquiries are handled directly on WhatsApp for quick responses.
            </p>
          </HeroEntrance>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: A. Contact Info, B. Opening Hours, E. Social Media, F. WhatsApp CTA */}
            <StaggerGroup staggerInterval={0.1} className="lg:col-span-5 space-y-8">
              <StaggerItem>
                <div className="bg-[#F7F7F7] border border-[#EAEAEA] p-7 space-y-5">
                  <h2 className="text-xl font-bold text-[#111111]">Contact Information</h2>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#555555]">Phone (Tap to Call)</p>
                        <a
                          href={formatTelHref(siteConfig.phone)}
                          className="font-semibold text-[#111111] hover:text-[#C9A45C] transition-colors duration-200 tabular-nums"
                        >
                          {siteConfig.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 mt-1" />
                      <div>
                        <p className="text-xs text-[#555555]">WhatsApp</p>
                        <a
                          href={generalWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#111111] hover:text-[#C9A45C] transition-colors duration-200 tabular-nums"
                        >
                          {siteConfig.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#555555]">Email</p>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="font-semibold text-[#111111] hover:text-[#C9A45C] transition-colors duration-200 break-all"
                        >
                          {siteConfig.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#555555]">Address</p>
                        <p className="font-medium text-[#111111]">{siteConfig.address}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="bg-[#F7F7F7] border border-[#EAEAEA] p-7">
                  <div className="flex items-center gap-2.5 mb-4">
                    <Clock className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                    <h2 className="text-xl font-bold text-[#111111]">Opening Hours</h2>
                  </div>
                  <div className="space-y-2 text-sm text-[#111111] font-medium">
                    <p>{siteConfig.weekdayHours}</p>
                    <p>{siteConfig.sundayHours}</p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="bg-[#F7F7F7] border border-[#EAEAEA] p-7">
                  <h2 className="text-xl font-bold text-[#111111] mb-4">Social Media</h2>
                  <div className="space-y-3 text-sm">
                    {socialChannels.map((channel) => (
                      <div
                        key={channel.name}
                        className="flex items-center justify-between py-2 border-b border-[#EAEAEA] last:border-b-0"
                      >
                        <span className="font-medium text-[#111111]">{channel.name}</span>
                        {channel.url ? (
                          <a
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:text-[#C9A45C] transition-colors duration-200"
                          >
                            <span>Visit Profile</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-xs text-[#777777]">Not configured yet</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-motion flex items-center justify-center gap-2.5 w-full px-6 py-4 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </StaggerItem>
            </StaggerGroup>

            {/* Right Column: D. WhatsApp Enquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <div className="bg-white border border-[#EAEAEA] p-7 sm:p-9">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-2">
                    Send an Enquiry
                  </p>
                  <h2 className="text-2xl font-bold text-[#111111] mb-2">
                    WhatsApp Enquiry Form
                  </h2>
                  <p className="text-sm text-[#555555] mb-6">
                    Fill in your details below and click Submit Enquiry to send your message directly
                    via WhatsApp.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-semibold text-[#111111] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 border border-[#CCCCCC] bg-white text-[#111111] text-sm transition-colors duration-200 focus:outline-none focus:border-[#111111]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#111111] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="e.g. +233 55 000 0000"
                        className="w-full px-4 py-3 border border-[#CCCCCC] bg-white text-[#111111] text-sm transition-colors duration-200 focus:outline-none focus:border-[#111111]"
                      />
                      {errors.phoneNumber && (
                        <p className="text-xs text-red-700 mt-1">{errors.phoneNumber}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#111111] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us the service, preferred day, or question you have"
                        className="w-full px-4 py-3 border border-[#CCCCCC] bg-white text-[#111111] text-sm transition-colors duration-200 focus:outline-none focus:border-[#111111]"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn-motion inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 bg-[#25D366] text-[#111111] text-sm font-semibold hover:brightness-95 cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Submit Enquiry via WhatsApp</span>
                    </button>
                  </form>

                  {submittedWhatsappUrl && (
                    <div className="mt-6 p-4 bg-[#F7F7F7] border border-[#EAEAEA] text-sm">
                      <p className="font-semibold text-[#111111] mb-1">
                        WhatsApp message ready
                      </p>
                      <p className="text-[#555555] mb-3">
                        If WhatsApp did not open automatically, tap the link below to send your enquiry:
                      </p>
                      <a
                        href={submittedWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] underline underline-offset-4 hover:text-[#C9A45C] transition-colors duration-200"
                      >
                        <span>Open WhatsApp with Enquiry</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>

          {/* C. Google Maps */}
          <Reveal>
            <div>
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A45C] mb-1">
                  Map &amp; Directions
                </p>
                <h2 className="text-2xl font-bold text-[#111111]">Find Us in Tamale</h2>
              </div>
              <ShopMap
                businessName={siteConfig.businessName}
                address={siteConfig.address}
                locationSummary={siteConfig.locationSummary}
                lat={siteConfig.mapLat}
                lng={siteConfig.mapLng}
                hasExactAddress={siteConfig.hasExactAddress}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
