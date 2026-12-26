import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronDown, Home, ShieldCheck, Utensils } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { LUXURY_EASE } from '../MotionPrimitives';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Class I to Class X',
    subtitle: 'Primary, Upper Primary & Secondary',
  },
  {
    icon: Home,
    title: 'Boys’ Residential Hostel',
    subtitle: 'Dedicated campus accommodation',
  },
  {
    icon: Utensils,
    title: 'Daily Meals & Dining',
    subtitle: 'Scheduled dining routine on campus',
  },
  {
    icon: ShieldCheck,
    title: 'Discipline & Character',
    subtitle: 'Holistic student development',
  },
];

export const HeroSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent } = state;
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-navy-deep"
    >
      {/* Full-bleed authentic campus background with subtle parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.img
          src="/images/campus-hero.jpg"
          alt="Vidyabharati Abashik School campus building and flower garden"
          initial={{ opacity: 0.35, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.35, ease: LUXURY_EASE }}
          className="h-full w-full object-cover object-[68%_42%] sm:object-[62%_45%]"
        />
      </motion.div>

      {/* Atmospheric dual-tone overlay for crisp editorial readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(11, 27, 23, 0.90) 0%, rgba(16, 40, 35, 0.72) 44%, rgba(15, 31, 47, 0.28) 76%, rgba(12, 26, 39, 0.42) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12, 25, 38, 0.50) 0%, rgba(12, 25, 38, 0.0) 30%, rgba(11, 30, 25, 0.84) 100%)',
        }}
      />

      {/* Decorative subtle vertical gold accent */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 0.35 }}
        transition={{ delay: 0.7, duration: 1.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute right-8 top-32 hidden h-32 w-[1px] origin-top bg-gradient-to-b from-gold to-transparent lg:block xl:right-12"
      />

      {/* Main editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-6 pt-24 sm:px-8 sm:pb-10 sm:pt-32 lg:px-12 lg:pt-36">
        <div className="max-w-2xl">
          {/* Gold eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.65, ease: LUXURY_EASE }}
            className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5"
          >
            <span className="gold-rule" />
            <span className="text-[11px] font-medium uppercase tracking-eyebrow text-gold-light">
              Private Boys&apos; Residential School
            </span>
            <span className="hidden text-gold/50 sm:inline">•</span>
            <span className="font-bengali text-sm tracking-wide text-ivory/90">
              {siteContent.bengaliName}
            </span>
          </motion.div>

          {/* Editorial H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.85, ease: LUXURY_EASE }}
            className="font-display text-[2.55rem] font-normal leading-[1.04] tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]"
          >
            {siteContent.heroHeadline}
          </motion.h1>

          {/* Supporting heading */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.72, ease: LUXURY_EASE }}
            className="mt-3 font-display text-lg italic tracking-wide text-gold-light sm:mt-4 sm:text-2xl"
          >
            {siteContent.heroSubheadline}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.72, ease: LUXURY_EASE }}
            className="mt-3.5 max-w-xl text-sm leading-relaxed text-ivory/90 sm:mt-5 sm:text-base"
          >
            {siteContent.heroDescription}
          </motion.p>

          {/* Dual CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.72, ease: LUXURY_EASE }}
            className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <button
              onClick={() => scrollTo('about')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep shadow-soft transition-all duration-300 hover:bg-gold-light sm:py-3.5"
            >
              <span>Explore Our School</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollTo('admissions')}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/10 px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-white/15 hover:text-gold-light sm:py-3.5"
            >
              <span>Admission Enquiry</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom floating glass info panel (no fake stats!) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.85, ease: LUXURY_EASE }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8"
      >
        <div className="glass-hero-panel grid grid-cols-1 divide-y divide-white/10 rounded-sm sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`flex items-center gap-3.5 px-4 py-3 sm:gap-4 sm:px-6 sm:py-5 ${
                  idx === 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
                } ${idx === 3 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''} ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-white/10 lg:border-l-0' : ''
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-forest-deep/50 text-gold-light">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-medium leading-tight text-white">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-ivory/70">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll down indicator */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-1 text-ivory/60 transition-colors hover:text-gold-light"
          >
            <span className="text-[10px] uppercase tracking-[0.26em]">Scroll</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
