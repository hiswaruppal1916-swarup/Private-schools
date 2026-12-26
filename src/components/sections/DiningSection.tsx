import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Info, Moon, Sun, Sunset } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ClipImageReveal, EditorialReveal, LUXURY_EASE, SectionEyebrow } from '../MotionPrimitives';

const MEAL_SLOTS = [
  { key: 'breakfast', label: 'Breakfast', icon: Coffee },
  { key: 'lunch', label: 'Lunch', icon: Sun },
  { key: 'eveningSnack', label: 'Evening Snacks', icon: Sunset },
  { key: 'dinner', label: 'Dinner', icon: Moon },
] as const;

export const DiningSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent, weeklyMenu } = state;
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const currentDay = weeklyMenu[selectedDayIdx] || weeklyMenu[0];

  return (
    <section id="dining" className="surface-paper bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Dining Visual */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <SectionEyebrow>Food &amp; Dining</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
                {siteContent.diningHeadline}
              </h2>
              <p className="mt-4 text-sm leading-[1.8] text-charcoal-soft sm:text-[15px]">
                {siteContent.diningIntro}
              </p>
            </EditorialReveal>

            <div className="relative mt-8">
              <ClipImageReveal
                src="/images/dining-preview.jpg"
                alt="Residential dining hall preview layout"
                className="aspect-[4/3] rounded-sm shadow-elevated"
              />
              <span className="glass-caption absolute bottom-3 left-3 right-3 rounded-sm px-3.5 py-2 text-[11px] text-ivory/90 sm:right-auto">
                Dining hall preview — replaceable with official school photo
              </span>
            </div>
          </div>

          {/* Right Interactive Weekly Menu Interface */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.12} className="rounded-sm border border-sage-border bg-white p-6 shadow-soft sm:p-8">
              <div className="flex flex-col gap-3 border-b border-sage-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Residential Dining Schedule
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-forest-deep sm:text-3xl">
                    Weekly Meal Plan
                  </h3>
                </div>
                <span className="self-start rounded-sm bg-sage px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-forest sm:self-center">
                  Editable via Admin
                </span>
              </div>

              {/* Day switcher */}
              <div className="mt-5 flex gap-1.5 overflow-x-auto pb-2">
                {weeklyMenu.map((d, idx) => (
                  <button
                    key={d.day}
                    onClick={() => setSelectedDayIdx(idx)}
                    className={`shrink-0 rounded-sm px-3.5 py-2 text-xs font-medium transition-all ${
                      selectedDayIdx === idx
                        ? 'bg-forest text-ivory shadow-sm'
                        : 'bg-ivory text-charcoal-soft hover:bg-sage hover:text-forest-deep'
                    }`}
                  >
                    {d.day.slice(0, 3)}
                  </button>
                ))}
              </div>

              {/* Meal cards for selected day */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDay.day}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  className="mt-5 grid gap-4 sm:grid-cols-2"
                >
                  {MEAL_SLOTS.map((slot) => {
                    const Icon = slot.icon;
                    const value = currentDay[slot.key];
                    const isUnset = value.toLowerCase().includes('to be updated');
                    return (
                      <div
                        key={slot.key}
                        className="rounded-sm border border-sage-border bg-ivory/65 p-4 transition-colors hover:border-gold/50"
                      >
                        <div className="flex items-center gap-2.5 text-forest">
                          <Icon className="h-4 w-4 text-gold-dark" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                            {slot.label}
                          </span>
                        </div>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            isUnset ? 'italic text-charcoal-muted' : 'font-medium text-charcoal'
                          }`}
                        >
                          {value}
                        </p>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-start gap-2.5 rounded-sm border border-gold/30 bg-ivory px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                <p>{siteContent.diningDisclaimer}</p>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
