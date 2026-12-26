import React from 'react';
import { Bell, Compass, HeartHandshake, Target } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ClipImageReveal, EditorialReveal, SectionEyebrow } from '../MotionPrimitives';

export const AboutSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent, announcements } = state;
  const activeAnnouncements = announcements.filter((a) => a.active);

  return (
    <section id="about" className="surface-paper relative bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Optional active school notice banner */}
        {activeAnnouncements.length > 0 && (
          <EditorialReveal className="mb-14">
            <div className="flex flex-col gap-3 rounded-sm border border-gold/35 bg-white px-5 py-4 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-start gap-3.5 sm:items-center">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-forest text-gold-light">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {activeAnnouncements[0].dateLabel}
                  </p>
                  <p className="font-display text-lg font-medium text-forest-deep sm:text-xl">
                    {activeAnnouncements[0].title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-charcoal-soft sm:text-sm">
                    {activeAnnouncements[0].body}
                  </p>
                </div>
              </div>
              <a
                href="#admissions"
                className="shrink-0 self-start rounded-sm border border-forest/25 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory sm:self-center"
              >
                Enquire Now
              </a>
            </div>
          </EditorialReveal>
        )}

        {/* Asymmetric two-column editorial spread */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <SectionEyebrow>About Our Institution</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl lg:text-[3.4rem]">
                {siteContent.aboutHeadline}
              </h2>
              <p className="font-bengali mt-3 text-base text-gold-dark">
                {siteContent.bengaliName}
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="mt-7 space-y-5 text-[15px] leading-[1.78] text-charcoal-soft">
              <p>{siteContent.aboutIntro}</p>
              <p>{siteContent.philosophy}</p>
            </EditorialReveal>

            {/* Vision & Mission editable blocks */}
            <EditorialReveal delay={0.18} className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="border-t border-gold/60 bg-white p-5 shadow-soft">
                <div className="mb-2.5 flex items-center gap-2 text-forest">
                  <Compass className="h-4 w-4 text-gold-dark" strokeWidth={1.7} />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    Institutional Vision
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-charcoal-soft">
                  {siteContent.vision}
                </p>
              </div>
              <div className="border-t border-forest/60 bg-white p-5 shadow-soft">
                <div className="mb-2.5 flex items-center gap-2 text-forest">
                  <Target className="h-4 w-4 text-gold-dark" strokeWidth={1.7} />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    Our Mission
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-charcoal-soft">
                  {siteContent.mission}
                </p>
              </div>
            </EditorialReveal>

            {/* Core values */}
            <EditorialReveal delay={0.24} className="mt-9">
              <div className="mb-3 flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-gold-dark" strokeWidth={1.7} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-forest">
                  Core Educational Values
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-sage-border pt-4 sm:grid-cols-3">
                {siteContent.values.map((val) => (
                  <div key={val} className="flex items-center gap-2 text-xs font-medium text-charcoal">
                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>

          {/* Right authentic photographic composition */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <div className="col-span-12 sm:col-span-8">
                <ClipImageReveal
                  src="/images/school-facade-seal.jpg"
                  alt="Vidyabharati Abashik School front facade displaying official crest and Bengali signage"
                  className="aspect-[4/4.6] rounded-sm shadow-elevated"
                />
              </div>

              <div className="col-span-12 flex flex-col justify-between gap-4 sm:col-span-4">
                <div className="border-l-2 border-gold bg-forest-deep p-5 text-ivory">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Institution Profile
                  </p>
                  <p className="mt-2 font-display text-2xl font-normal leading-snug">
                    Class I – X
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                    Private boys’ residential campus integrating education, hostel life, and daily dining.
                  </p>
                </div>

                <ClipImageReveal
                  src="/images/inauguration-function.jpg"
                  alt="School dignitaries, staff, and community members gathered at the school entrance"
                  delay={0.18}
                  className="aspect-[4/3.6] rounded-sm shadow-soft"
                />
              </div>
            </div>

            {/* Subtle authentic caption */}
            <EditorialReveal delay={0.28} className="mt-4 flex items-center justify-between border-t border-sage-border pt-3 text-[11px] text-charcoal-muted">
              <span>Authentic school campus &amp; community photographs</span>
              <span className="italic">Details verified prior to publication</span>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
