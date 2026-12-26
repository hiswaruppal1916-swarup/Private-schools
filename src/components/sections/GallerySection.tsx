import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, ShieldAlert, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import type { GalleryCategory } from '../../types/school';
import { EditorialReveal, LUXURY_EASE, SectionEyebrow } from '../MotionPrimitives';
import { PhotoRemovalModal } from '../PhotoRemovalModal';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Campus',
  'Classrooms',
  'Hostel',
  'Food & Dining',
  'Sports',
  'Cultural Events',
  'School Functions',
  'Student Activities',
];

export const GallerySection: React.FC = () => {
  const { state } = useSchool();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [removalOpen, setRemovalOpen] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? state.gallery
      : state.gallery.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const currentItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || lightboxIdx === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) setLightboxIdx((lightboxIdx + 1) % filtered.length);
      else setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
    }
    setTouchStartX(null);
  };

  return (
    <section id="gallery" className="surface-paper bg-ivory py-20 sm:py-24 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <SectionEyebrow>Campus &amp; Life Gallery</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
              Moments From Campus.
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="flex flex-wrap items-center gap-4 text-xs text-charcoal-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-forest" />
              Authentic school photo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Replaceable preview
            </span>
            <button
              onClick={() => setRemovalOpen(true)}
              className="inline-flex items-center gap-1 text-forest underline underline-offset-4 hover:text-gold-dark"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Photo removal request
            </button>
          </EditorialReveal>
        </div>

        {/* Category Filter Strip */}
        <EditorialReveal delay={0.14} className="mt-10 border-b border-sage-border pb-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? state.gallery.length
                  : state.gallery.filter((g) => g.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`shrink-0 rounded-sm px-4 py-2 text-xs font-medium tracking-[0.04em] transition-all ${
                    isActive
                      ? 'bg-forest text-ivory shadow-sm'
                      : 'border border-sage-border bg-white text-charcoal-soft hover:border-forest/40 hover:text-forest-deep'
                  }`}
                >
                  {cat}{' '}
                  <span className={`ml-1 text-[10px] ${isActive ? 'text-gold-light' : 'text-charcoal-muted'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </EditorialReveal>

        {/* Masonry Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-sm border border-dashed border-sage-border bg-white px-6 py-16 text-center">
            <ImageOff className="mx-auto mb-3 h-9 w-9 text-charcoal-muted/60" />
            <h3 className="font-display text-2xl text-forest-deep">
              No photographs in &ldquo;{activeCategory}&rdquo; yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-charcoal-soft">
              Authentic photographs for this category can be uploaded anytime from the Admin
              Dashboard. No unrelated stock images are displayed here.
            </p>
          </div>
        ) : (
          <motion.div layout className="masonry-grid mt-10">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.figure
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="masonry-item group overflow-hidden rounded-sm border border-sage-border bg-white shadow-soft transition-shadow duration-300 hover:shadow-elevated"
                >
                  <button
                    onClick={() => setLightboxIdx(idx)}
                    className="relative block min-h-[180px] w-full overflow-hidden bg-forest-deep text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/25" />
                    <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-sm bg-forest-deep/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                    <span
                      className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm ${
                        item.isAuthentic
                          ? 'bg-forest-deep/85 text-ivory'
                          : 'bg-navy-deep/80 text-gold-light'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.isAuthentic ? 'bg-emerald-400' : 'bg-gold'
                        }`}
                      />
                      {item.isAuthentic ? 'Authentic' : 'Preview'}
                    </span>
                  </button>
                  <figcaption className="p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium text-forest-deep">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-soft">{item.caption}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Full-screen interactive Lightbox with swipe + keyboard navigation */}
      <AnimatePresence>
        {currentItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 bg-black/40 text-white hover:border-gold hover:text-gold"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
                  }}
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/20 bg-black/45 text-white hover:border-gold hover:text-gold sm:left-6"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % filtered.length);
                  }}
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/20 bg-black/45 text-white hover:border-gold hover:text-gold sm:right-6"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-forest-deep"
            >
              <div className="flex flex-1 items-center justify-center bg-black/60">
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 p-5 text-ivory sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    {currentItem.category} • {currentItem.isAuthentic ? 'Authentic school photo' : 'Replaceable preview'}
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal">{currentItem.title}</h3>
                  <p className="mt-1 text-xs text-ivory/75">{currentItem.caption}</p>
                </div>
                <span className="shrink-0 text-xs text-ivory/60">
                  {lightboxIdx + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PhotoRemovalModal open={removalOpen} onClose={() => setRemovalOpen(false)} />
    </section>
  );
};
