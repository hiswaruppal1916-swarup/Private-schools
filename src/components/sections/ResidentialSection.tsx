import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Home, Info, Shield, Trees } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { EditorialReveal, LUXURY_EASE, SectionEyebrow } from '../MotionPrimitives';

type TabKey = 'accommodation' | 'routine' | 'care' | 'environment';

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'accommodation', label: 'Hostel Accommodation', icon: Home },
  { key: 'routine', label: 'Daily Routine', icon: Clock },
  { key: 'care', label: 'Student Care', icon: Shield },
  { key: 'environment', label: 'Hostel Environment', icon: Trees },
];

export const ResidentialSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent, hostelSections, dailyRoutine } = state;
  const [activeTab, setActiveTab] = useState<TabKey>('accommodation');

  const currentSection = hostelSections.find((s) => s.key === activeTab);

  return (
    <section
      id="residential"
      className="relative overflow-hidden bg-forest-deep py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 85% 15%, rgba(199, 166, 106, 0.14) 0%, transparent 50%), radial-gradient(ellipse at 10% 85%, rgba(21, 37, 58, 0.65) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <SectionEyebrow light>Residential Life — Core Pillar</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]">
              {siteContent.residentialHeadline}
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="max-w-md text-sm leading-relaxed text-ivory/75">
            <p>{siteContent.residentialIntro}</p>
          </EditorialReveal>
        </div>

        {/* Interactive pill-free underline tab navigation */}
        <EditorialReveal delay={0.16} className="mt-12 border-b border-white/15">
          <div className="flex gap-2 overflow-x-auto pb-0 sm:gap-8">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative flex shrink-0 items-center gap-2.5 whitespace-nowrap pb-4 pt-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors sm:text-[12.5px] ${
                    isActive ? 'text-gold-light' : 'text-ivory/65 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="residential-tab-bar"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </EditorialReveal>

        {/* Active Tab Content */}
        <div className="mt-10 min-h-[420px]">
          <AnimatePresence mode="wait">
            {activeTab === 'routine' ? (
              <motion.div
                key="routine"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              >
                <div className="mb-8 flex items-start gap-3 rounded-sm border border-gold/30 bg-white/5 px-4 py-3.5 text-xs leading-relaxed text-ivory/85">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <p>{siteContent.routineDisclaimer}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {dailyRoutine.map((slot, idx) => (
                    <div
                      key={slot.id}
                      className="glass-card-dark flex flex-col justify-between rounded-sm p-6 transition-colors hover:border-gold/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                            0{idx + 1} • {slot.period}
                          </span>
                          <span
                            className={`rounded-sm px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                              slot.confirmed
                                ? 'bg-gold/20 text-gold-light'
                                : 'bg-white/10 text-ivory/65'
                            }`}
                          >
                            {slot.timeLabel}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-normal text-white">
                          {slot.activity}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ivory/75">
                          {slot.description}
                        </p>
                      </div>
                      {!slot.confirmed && (
                        <p className="mt-4 border-t border-white/10 pt-3 text-[10.5px] italic text-ivory/50">
                          Confirm exact timing via Admin Dashboard
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              currentSection && (
                <motion.div
                  key={currentSection.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div className="lg:col-span-7">
                    <div className="relative overflow-hidden rounded-sm border border-white/15 shadow-elevated">
                      <img
                        src={currentSection.imageUrl}
                        alt={currentSection.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                      {currentSection.isRepresentative && (
                        <div className="glass-caption absolute bottom-4 left-4 right-4 rounded-sm px-4 py-2.5 text-[11px] text-ivory/90 sm:right-auto">
                          Architectural preview — replace with official school hostel photograph in Admin
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      {currentSection.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-normal text-white sm:text-4xl">
                      {currentSection.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.8] text-ivory/80">
                      {currentSection.description}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/15 pt-5">
                      {currentSection.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-ivory/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <a
                        href="#admissions"
                        className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-deep transition-colors hover:bg-gold-light"
                      >
                        Ask About Hostel Life
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        {/* Honesty note regarding supervision/safety */}
        <EditorialReveal delay={0.18} className="mt-14 border-t border-white/15 pt-6 text-center text-xs text-ivory/60">
          Parents are encouraged to visit the campus and speak directly with the school office to
          review current hostel capacity, supervision arrangements, daily schedule, and residential
          guidelines before admission.
        </EditorialReveal>
      </div>
    </section>
  );
};
