import { Star } from 'lucide-react';
import { STUDENT_REVIEWS, TRAINER_PROFILE } from '../data/siteContent';

export function TrainerAndReviewsSection() {
  return (
    <>
      <section id="trainer" className="bg-surface py-20 sm:py-24 border-b border-line-subtle">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-brand mb-2">Lead Instructor</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.02em] leading-[1.12] text-ink">
                {TRAINER_PROFILE.name}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                {TRAINER_PROFILE.role} <span aria-hidden="true" className="mx-1.5">·</span> {TRAINER_PROFILE.location}
              </p>

              <dl className="mt-8 border-t border-line">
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

            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-ink tabular-nums">4.7 / 5</span>
                </div>
                <div className="text-xs text-ink-muted mt-0.5 tabular-nums">
                  Justdial · ~200 reviews
                </div>
              </div>
              <div className="h-9 w-px bg-line hidden sm:block" aria-hidden="true" />
              <div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="font-display text-xl font-bold text-ink tabular-nums">4.6 / 5</span>
                </div>
                <div className="text-xs text-ink-muted mt-0.5">
                  Google Reviews rating
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-surface border border-line rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <p className="text-[15px] leading-[1.65] text-ink">
                  “{review.quote}”
                </p>

                <footer className="mt-6 pt-4 border-t border-line">
                  <div className="text-sm font-semibold text-ink">{review.authorLabel}</div>
                  <div className="mt-0.5 text-xs text-ink-muted">
                    {review.track} <span aria-hidden="true" className="mx-1">·</span> {review.platform}
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
