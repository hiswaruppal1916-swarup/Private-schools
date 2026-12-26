import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import type { FacilityItem } from '../../types/school';
import { EditorialReveal, LUXURY_EASE, SectionEyebrow } from '../MotionPrimitives';

export const FacilitiesSection: React.FC = () => {
  const { state } = useSchool();
  const [lightbox, setLightbox] = useState<FacilityItem | null>(null);

  return (
    <section id="facilities" className="bg-sage-soft py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <SectionEyebrow>Hostel &amp; Campus Facilities</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
              Spaces Designed for Study, Rest &amp; Order.
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.1} className="max-w-md text-sm leading-relaxed text-charcoal-soft">
            <p>
              Verified campus spaces appear alongside clearly labeled architectural preview slots
              that the school office can update with real photographs anytime from the Admin
              Dashboard.
            </p>
          </EditorialReveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {state.facilities.map((item, idx) => (
            <EditorialReveal key={item.id} delay={idx * 0.06}>
              <button
                onClick={() => setLightbox(item)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-forest-deep text-left shadow-soft focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent transition-opacity duration-300 group-hover:from-forest-deep/95" />

                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-sm bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </div>

                <div className="absolute left-4 top-4 rounded-sm bg-forest-deep/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm">
                  {item.category}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-normal text-white">{item.name}</h3>
                    {item.isRepresentative && (
                      <span className="shrink-0 rounded-sm border border-gold/40 bg-black/35 px-2 py-0.5 text-[9.5px] uppercase tracking-wider text-gold-light">
                        Preview
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ivory/80">
                    {item.description}
                  </p>
                </div>
              </button>
            </EditorialReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-sm bg-forest-deep shadow-elevated"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-sm bg-black/50 text-white backdrop-blur-sm hover:text-gold"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightbox.imageUrl}
                alt={lightbox.name}
                className="max-h-[72vh] w-full object-contain bg-black"
              />
              <div className="p-5 sm:p-6 text-ivory">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  {lightbox.category}
                  {lightbox.isRepresentative ? ' • Representative preview (replaceable)' : ' • Verified school photo'}
                </span>
                <h3 className="mt-1 font-display text-2xl font-normal sm:text-3xl">
                  {lightbox.name}
                </h3>
                <p className="mt-1.5 text-sm text-ivory/75">{lightbox.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
