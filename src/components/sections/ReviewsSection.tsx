import React, { useEffect, useState } from 'react';
import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import type { VerifiedReview } from '../../types/school';
import { EditorialReveal, SectionEyebrow } from '../MotionPrimitives';

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const ReviewsSection: React.FC = () => {
  const { state } = useSchool();
  const { siteContent, reviews: storedReviews } = state;
  const [liveReviews, setLiveReviews] = useState<VerifiedReview[] | null>(null);
  const [liveRating, setLiveRating] = useState<number | null>(null);
  const [liveCount, setLiveCount] = useState<number | null>(null);

  useEffect(() => {
    const endpoint = siteContent.googleReviewsApiEndpoint || (import.meta.env.VITE_GOOGLE_REVIEWS_ENDPOINT as string | undefined);
    if (!endpoint) return;
    let active = true;
    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.reviews)) setLiveReviews(data.reviews);
        if (typeof data.rating === 'number') setLiveRating(data.rating);
        if (typeof data.user_ratings_total === 'number') setLiveCount(data.user_ratings_total);
      })
      .catch(() => {
        // Silently retain honest fallback state when live API is unavailable
      });
    return () => {
      active = false;
    };
  }, [siteContent.googleReviewsApiEndpoint]);

  const displayedReviews = liveReviews && liveReviews.length > 0 ? liveReviews : storedReviews;
  const computedAvg =
    liveRating ??
    (displayedReviews.length > 0
      ? displayedReviews.reduce((acc, r) => acc + r.rating, 0) / displayedReviews.length
      : null);
  const displayedCount = liveCount ?? displayedReviews.length;
  const mapsLink = siteContent.googleReviewsUrl || siteContent.googleMapsDirectionsUrl;

  return (
    <section id="reviews" className="bg-sage-soft py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <EditorialReveal className="max-w-2xl">
            <SectionEyebrow>Parent Voices &amp; Reputation</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-forest-deep sm:text-5xl">
              What Parents Say About Us.
            </h2>
          </EditorialReveal>

          {mapsLink && (
            <EditorialReveal delay={0.1}>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm border border-forest/25 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                <GoogleMark className="h-4 w-4" />
                View All Google Reviews
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </EditorialReveal>
          )}
        </div>

        {/* Display verified reviews ONLY when real data is available */}
        {displayedReviews.length > 0 ? (
          <div className="mt-12">
            {computedAvg !== null && (
              <div className="mb-8 inline-flex flex-wrap items-center gap-4 rounded-sm border border-sage-border bg-white px-5 py-3.5 shadow-soft">
                <GoogleMark className="h-6 w-6" />
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-3xl font-medium text-forest-deep">
                    {computedAvg.toFixed(1)}
                  </span>
                  <div className="flex text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4"
                        fill={i < Math.round(computedAvg) ? '#C7A66A' : 'none'}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-charcoal-muted">
                  Based on {displayedCount} verified review{displayedCount === 1 ? '' : 's'}
                </span>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedReviews.map((review, idx) => (
                <EditorialReveal key={review.id} delay={idx * 0.07}>
                  <article className="flex h-full flex-col justify-between rounded-sm border border-sage-border bg-white p-6 shadow-soft">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex text-gold">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5"
                              fill={i < review.rating ? '#C7A66A' : 'none'}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-charcoal-muted">
                          {review.source === 'google_verified' ? 'Google Review' : 'Verified'}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-3 border-t border-sage-border pt-4">
                      {review.profileImageUrl ? (
                        <img
                          src={review.profileImageUrl}
                          alt={review.reviewerName}
                          className="h-9 w-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-xs font-semibold text-gold-light">
                          {review.reviewerName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-forest-deep">{review.reviewerName}</p>
                        <p className="text-[11px] text-charcoal-muted">{review.dateLabel}</p>
                      </div>
                    </div>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        ) : (
          /* Honest, zero-fabrication Google Reviews fallback card */
          <EditorialReveal delay={0.12} className="mt-12">
            <div className="rounded-sm border border-sage-border bg-white p-8 shadow-soft sm:p-10 lg:p-12">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="mb-4 inline-flex items-center gap-3 rounded-sm border border-sage-border bg-ivory px-3.5 py-2">
                    <GoogleMark className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-deep">
                      Google Business Profile Reviews
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-normal text-forest-deep sm:text-4xl">
                    Verified Reviews Only — No Sample Testimonials.
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-soft">
                    We do not display fabricated reviews, invented parent names, or permanently
                    hardcoded star ratings. Connect the school&apos;s verified Google Place ID or
                    authorized Google Reviews feed (or add verified reviews in the Admin Dashboard)
                    to show live parent feedback here.
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-xs text-charcoal-muted">
                    <ShieldCheck className="h-4 w-4 text-forest" />
                    <span>
                      {siteContent.googlePlaceId
                        ? `Configured Place ID: ${siteContent.googlePlaceId}`
                        : 'Google Place ID awaiting confirmation in Admin Dashboard.'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                  {mapsLink ? (
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-light lg:w-auto"
                    >
                      View on Google Maps
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-light lg:w-auto"
                    >
                      Contact School Office
                    </a>
                  )}
                  <p className="text-center text-[11px] text-charcoal-muted lg:text-right">
                    Link &amp; live feed configurable in Admin Dashboard → Contact &amp; Google Maps
                  </p>
                </div>
              </div>
            </div>
          </EditorialReveal>
        )}
      </div>
    </section>
  );
};
