import { useCallback, useState } from 'react';
import { Star } from 'lucide-react';
import { TRAINER_PROFILE } from '../data/siteContent';
import { LiveGoogleReviews, type LiveReviewSummary } from './LiveGoogleReviews';

export function TrainerAndReviewsSection() {
  const [summary, setSummary] = useState<LiveReviewSummary>({
    rating: 4.7,
    userRatingCount: 195,
    googleMapsUri: null,
  });

  const handleSummaryLoaded = useCallback((live: LiveReviewSummary) => {
    setSummary((prev) => ({
      rating: live.rating ?? prev.rating,
      userRatingCount: live.userRatingCount ?? prev.userRatingCount,
      googleMapsUri: live.googleMapsUri ?? prev.googleMapsUri,
    }));
  }, []);

  const displayRating = summary.rating !== null ? summary.rating.toFixed(1) : '4.7';
  const displayCount = summary.userRatingCount ?? 195;

  return (
    <>
      <section id="trainer" className="bg-surface py-20 sm:py-24 border-b border-line-subtle">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="mb-7 w-full max-w-[280px] aspect-square rounded-xl overflow-hidden border border-line bg-white">
                <img
                  src="/assets/aistudio/Ashish_Pradhan_New_4d434eaa.png"
                  alt="Ashish Pradhan, Founder and Head Trainer at Enlight Spoken English"
                  className="w-full h-full object-contain object-bottom"
                />
              </div>

              <p className="text-sm font-medium text-brand mb-2">Lead Instructor</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.12] text-ink">
                {TRAINER_PROFILE.name}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                {TRAINER_PROFILE.role} <span aria-hidden="true" className="mx-1.5">·</span> {TRAINER_PROFILE.location}
              </p>

              <dl className="mt-7 border-t border-line">
                {TRAINER_PROFILE.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="py-3.5 border-b border-line flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                  >
                    <dt className="text-xs font-medium text-ink-muted">{cred.label}</dt>
                    <dd className="text-sm font-medium text-ink tabular-nums sm:text-right">
                      {cred.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] text-ink-secondary max-w-[62ch]">
                {TRAINER_PROFILE.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <figure className="mt-10 pt-8 border-t border-line max-w-[60ch]">
                <blockquote className="font-display text-xl sm:text-2xl font-medium leading-[1.35] tracking-[-0.01em] text-ink">
                  “{TRAINER_PROFILE.quote}”
                </blockquote>
                <figcaption className="mt-4 text-xs text-ink-muted">
                  Teaching philosophy <span aria-hidden="true" className="mx-1.5">·</span> {TRAINER_PROFILE.name}, Founder
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-canvas py-20 sm:py-24 border-b border-line-subtle">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-line">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-brand mb-2">Student Feedback</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.15] text-ink">
                Trusted by working professionals and students across Pune.
              </h2>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-ink tabular-nums">
                    {displayRating} / 5
                  </span>
                </div>
                <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
                  Google Rating · {displayCount} reviews
                </div>
              </div>
            </div>
          </div>

          <LiveGoogleReviews onSummaryLoaded={handleSummaryLoaded} />
        </div>
      </section>
    </>
  );
}
