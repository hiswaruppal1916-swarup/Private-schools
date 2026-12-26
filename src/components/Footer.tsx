import React, { useState } from 'react';
import { ArrowUpRight, Lock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSchool } from '../context/SchoolContext';
import { SchoolCrest } from './SchoolCrest';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PhotoRemovalModal } from './PhotoRemovalModal';

export const Footer: React.FC = () => {
  const { state } = useSchool();
  const { siteContent } = state;
  const [removalOpen, setRemovalOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <footer className="relative bg-forest-deep text-ivory">
        {/* Top subtle gold rule */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <div className="mx-auto max-w-[1360px] px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Identity column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <SchoolCrest size={50} />
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-[0.06em] text-white">
                    {siteContent.schoolName}
                  </h3>
                  <p className="font-bengali mt-0.5 text-sm text-gold-light">
                    {siteContent.bengaliName}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/75">
                Private boys’ residential school from Class I to Class X dedicated to academic
                learning, discipline, residential accommodation, daily meals, and personal
                development.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-sm border border-gold/25 bg-white/5 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-gold-light">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                <span>Child Privacy & Consent First</span>
              </div>
            </div>

            {/* Explore links */}
            <div className="lg:col-span-3">
              <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-eyebrow text-gold">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-ivory/80">
                {[
                  { label: 'About the School', id: 'about' },
                  { label: 'Academics (Class I–X)', id: 'academics' },
                  { label: 'Residential Life', id: 'residential' },
                  { label: 'Food & Dining', id: 'dining' },
                  { label: 'Hostel & Facilities', id: 'facilities' },
                  { label: 'Photo Gallery', id: 'gallery' },
                  { label: 'Google Reviews', id: 'reviews' },
                  { label: 'Admission Enquiry', id: 'admissions' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="editorial-link text-ivory/75 transition-colors hover:text-gold-light"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact summary */}
            <div className="lg:col-span-4">
              <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-eyebrow text-gold">
                School Office & Location
              </h4>
              <div className="space-y-3.5 text-sm text-ivory/80">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <p className="leading-relaxed">
                    {siteContent.officialAddress}
                    {!siteContent.addressConfirmed && (
                      <span className="mt-1 block text-[11px] text-gold-light/80">
                        (Editable in Admin Dashboard)
                      </span>
                    )}
                  </p>
                </div>
                {siteContent.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-gold" />
                    <a
                      href={`tel:${siteContent.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-gold-light"
                    >
                      {siteContent.phone}
                    </a>
                  </div>
                )}
                {siteContent.whatsapp && siteContent.whatsapp.replace(/\D/g, '').length >= 10 && (
                  <div className="flex items-center gap-3">
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <a
                      href={`https://wa.me/${siteContent.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${siteContent.schoolName}, I would like to enquire about admission.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold-light"
                    >
                      WhatsApp: {siteContent.whatsapp}
                    </a>
                  </div>
                )}
                {siteContent.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-gold" />
                    <a href={`mailto:${siteContent.email}`} className="hover:text-gold-light">
                      {siteContent.email}
                    </a>
                  </div>
                )}
                <p className="text-xs text-ivory/60">{siteContent.officeHours}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setRemovalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ivory/85 transition-colors hover:border-gold hover:text-gold-light"
                >
                  Request Photo Removal
                </button>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-gold/30 bg-gold/10 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-gold-light transition-colors hover:bg-gold hover:text-forest-deep"
                >
                  <Lock className="h-3 w-3" />
                  Admin Portal
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteContent.schoolName}. All rights reserved.
            </p>
            <p>
              Photographs of students require guardian consent. Admission enquiries remain private.
            </p>
          </div>
        </div>
      </footer>

      <PhotoRemovalModal open={removalOpen} onClose={() => setRemovalOpen(false)} />
    </>
  );
};
