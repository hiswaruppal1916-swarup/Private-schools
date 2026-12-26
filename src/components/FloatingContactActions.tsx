import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { LUXURY_EASE } from './MotionPrimitives';

export const FloatingContactActions: React.FC = () => {
  const { state } = useSchool();
  const { siteContent } = state;

  const phoneDigits = (siteContent.phone || '').replace(/[^\d+]/g, '');
  const whatsappDigits = (siteContent.whatsapp || siteContent.phone || '').replace(/\D/g, '');

  if (!phoneDigits && whatsappDigits.length < 10) return null;

  const waHref =
    whatsappDigits.length >= 10
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
          `Hello ${siteContent.schoolName}, I would like to enquire about admission and hostel details.`
        )}`
      : null;
  const telHref = phoneDigits ? `tel:${phoneDigits}` : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5, ease: LUXURY_EASE }}
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
      aria-label="Quick contact actions"
    >
      {waHref && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#25D366] text-white shadow-elevated transition-all duration-300 hover:scale-105 hover:bg-[#1FB859] focus:outline-none focus:ring-2 focus:ring-gold sm:h-[52px] sm:w-[52px]"
        >
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-sm border border-gold/30 bg-forest-deep/95 px-3 py-1.5 text-[11px] font-medium tracking-wide text-ivory opacity-0 shadow-soft backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            WhatsApp Us
          </span>
          <MessageCircle className="h-5 w-5 sm:h-[22px] sm:w-[22px]" fill="currentColor" strokeWidth={1.6} />
        </a>
      )}

      {telHref && (
        <a
          href={telHref}
          aria-label={`Call ${siteContent.phone}`}
          title={`Call ${siteContent.phone}`}
          className="group flex h-12 w-12 items-center justify-center rounded-full border border-gold/70 bg-forest-deep text-gold-light shadow-elevated transition-all duration-300 hover:scale-105 hover:bg-forest hover:text-white focus:outline-none focus:ring-2 focus:ring-gold sm:h-[52px] sm:w-[52px]"
        >
          <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-sm border border-gold/30 bg-forest-deep/95 px-3 py-1.5 text-[11px] font-medium tracking-wide text-ivory opacity-0 shadow-soft backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            Call {siteContent.phone}
          </span>
          <Phone className="h-5 w-5 sm:h-[21px] sm:w-[21px]" strokeWidth={1.9} />
        </a>
      )}
    </motion.div>
  );
};
