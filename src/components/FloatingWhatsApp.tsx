import React from 'react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { buildGeneralBookingUrl } from '../lib/whatsapp';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const { siteConfig } = useShop();
  const whatsappUrl = buildGeneralBookingUrl(
    siteConfig.whatsappNumber,
    siteConfig.businessName
  );

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.45, ease: EDITORIAL_EASE }}
      className="btn-motion fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 bg-[#25D366] text-[#111111] font-semibold text-sm shadow-lg hover:brightness-95 min-h-[48px]"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Book on WhatsApp</span>
    </motion.a>
  );
}
