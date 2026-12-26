import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ClipImageReveal, EditorialReveal, SectionEyebrow } from '../MotionPrimitives';

export const StudentLifeSection: React.FC = () => {
  return (
    <section className="bg-navy py-20 text-ivory sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <SectionEyebrow light>Student Life &amp; Functions</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-white sm:text-5xl">
                Community, Tradition &amp; Shared Milestones.
              </h2>
              <p className="mt-5 text-sm leading-[1.82] text-ivory/80 sm:text-[15px]">
                Beyond daily lessons and study hours, residential schooling brings together
                educators, elders, families, and students around shared institutional functions,
                everyday discipline, and open-air recreation.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-ivory/60">
                Only photographs and activities confirmed by the school are featured here. As the
                school shares additional sports, cultural, and student-activity photographs, they
                can be published directly via the Admin Dashboard.
              </p>

              <a
                href="#gallery"
                className="editorial-link mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light hover:text-white"
              >
                Explore Photo Gallery
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </EditorialReveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-12 lg:col-span-7">
            <div className="sm:col-span-7">
              <div className="relative">
                <ClipImageReveal
                  src="/images/inauguration-function.jpg"
                  alt="Community dignitaries and school staff during an official campus function"
                  className="aspect-[4/3.6] rounded-sm shadow-elevated"
                />
                <div className="glass-caption absolute bottom-3 left-3 right-3 rounded-sm px-3.5 py-2 text-[11px] text-ivory/95">
                  School Function — Authentic campus gathering photograph
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 sm:col-span-5">
              <div className="relative">
                <ClipImageReveal
                  src="/images/classroom-interior.jpg"
                  alt="Focused classroom setting ready for daily academic learning"
                  delay={0.12}
                  className="aspect-[4/3] rounded-sm shadow-soft"
                />
                <div className="glass-caption absolute bottom-2.5 left-2.5 rounded-sm px-2.5 py-1 text-[10px] text-ivory/95">
                  Classroom Learning
                </div>
              </div>

              <div className="relative">
                <ClipImageReveal
                  src="/images/playground-preview.jpg"
                  alt="Open green school grounds preview layout"
                  delay={0.22}
                  className="aspect-[4/3] rounded-sm shadow-soft"
                />
                <div className="glass-caption absolute bottom-2.5 left-2.5 rounded-sm px-2.5 py-1 text-[10px] text-gold-light">
                  Grounds preview — replaceable
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
