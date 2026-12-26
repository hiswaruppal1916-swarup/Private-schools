import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookMarked, Check, GraduationCap, Users, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import type { AcademicLevel } from '../../types/school';
import { EditorialReveal, LUXURY_EASE, SectionEyebrow } from '../MotionPrimitives';

const ACADEMIC_PILLARS = [
  {
    icon: BookMarked,
    title: 'Classroom Environment',
    description:
      'Daylit, uncluttered wooden-desk classrooms focused on attentive listening, writing practice, and structured lessons.',
  },
  {
    icon: Users,
    title: 'Teacher–Student Interaction',
    description:
      'Encouraging approachable guidance where learners feel comfortable asking questions during school and study hours.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Support & Habits',
    description:
      'Residential routines help students build consistent reading, revision, and homework habits beyond class time.',
  },
];

export const AcademicsSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent, academicLevels } = state;
  const [selected, setSelected] = useState<AcademicLevel | null>(null);

  return (
    <section id="academics" className="bg-sage-soft py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <SectionEyebrow>Academic Excellence</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
              Structured Learning Across Ten Formative Years.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.12} className="max-w-md text-sm leading-relaxed text-charcoal-soft">
            <p>{siteContent.academicNote}</p>
          </EditorialReveal>
        </div>

        {/* 3 Academic Stage Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {academicLevels.map((level, idx) => (
            <EditorialReveal key={level.id} delay={idx * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-sage-border bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated">
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                  <img
                    src={level.imageUrl}
                    alt={`${level.title} — ${level.classRange}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 rounded-sm bg-forest-deep/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                    {level.classRange}
                  </div>

                  {level.isRepresentative && (
                    <span className="absolute bottom-3 right-3 rounded-sm bg-navy-deep/75 px-2.5 py-1 text-[10px] tracking-wide text-ivory/85 backdrop-blur-sm">
                      Preview photo — replaceable
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Stage 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium text-forest-deep sm:text-[1.75rem]">
                    {level.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-soft">
                    {level.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-sage-border pt-4">
                    <button
                      onClick={() => setSelected(level)}
                      className="editorial-link text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-gold-dark"
                    >
                      Learn More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-[11px] text-charcoal-muted">{level.classRange}</span>
                  </div>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>

        {/* Supporting teaching pillars */}
        <div className="mt-14 grid gap-6 border-t border-sage-border pt-12 md:grid-cols-3">
          {ACADEMIC_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <EditorialReveal key={item.title} delay={idx * 0.08} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-white text-forest">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h4 className="font-display text-xl font-medium text-forest-deep">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">
                    {item.description}
                  </p>
                </div>
              </EditorialReveal>
            );
          })}
        </div>

        {/* Honest board affiliation note */}
        <EditorialReveal delay={0.18} className="mt-10 rounded-sm border border-gold/35 bg-ivory px-5 py-3.5 text-center text-xs text-charcoal-soft">
          <strong className="font-semibold text-forest-deep">Affiliation &amp; Curriculum Note:</strong>{' '}
          {siteContent.boardAffiliationNote}
        </EditorialReveal>
      </div>

      {/* Learn More editorial modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm bg-ivory shadow-elevated"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={selected.imageUrl}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-sm bg-forest-deep/80 text-white backdrop-blur-sm hover:text-gold"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {selected.classRange}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-normal sm:text-4xl">
                    {selected.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-charcoal-soft sm:text-[15px]">
                  {selected.summary}
                </p>

                <h4 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  Educational Focus
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.details.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-sm border border-sage-border bg-white px-4 py-3 text-xs text-charcoal-muted">
                  {selected.curriculumNote}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="#admissions"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-forest-light"
                  >
                    Enquire for {selected.classRange}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-xs font-medium uppercase tracking-[0.12em] text-charcoal-muted hover:text-forest-deep"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
