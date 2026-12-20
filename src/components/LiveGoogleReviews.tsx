import { useCallback, useEffect, useRef, useState } from 'react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { ExternalLink, RefreshCw, Star } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteContent';

export interface LiveReviewSummary {
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
}

interface ParsedGoogleReview {
  id: string;
  rating: number;
  text: string;
  relativeTime: string;
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
  reviewUri: string | null;
}

interface ReviewsFetcherProps {
  onSummaryLoaded: (summary: LiveReviewSummary) => void;
}

const SEARCH_QUERY = 'Enlight Spoken English Karve Nagar Pune';

function AuthorAvatar({ name, photoUri }: { name: string; photoUri: string | null }) {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = name.trim().charAt(0).toUpperCase() || 'G';

  if (photoUri && !imgFailed) {
    return (
      <img
        src={photoUri}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-9 h-9 rounded-full object-cover shrink-0 bg-line-subtle"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-9 h-9 rounded-full bg-brand-soft text-brand font-display font-bold text-sm flex items-center justify-center shrink-0"
    >
      {initial}
    </div>
  );
}

function StarRow({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          className={`w-3.5 h-3.5 ${
            index <= clamped
              ? 'fill-amber-500 text-amber-500'
              : 'fill-transparent text-slate-300'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ReviewsFetcher({ onSummaryLoaded }: ReviewsFetcherProps) {
  const placesLibrary = useMapsLibrary('places');
  const [reviews, setReviews] = useState<ParsedGoogleReview[]>([]);
  const [mapsUri, setMapsUri] = useState<string>(CONTACT_INFO.mapsUrl);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  const onSummaryRef = useRef(onSummaryLoaded);
  onSummaryRef.current = onSummaryLoaded;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  const fetchReviews = useCallback(
    async (requestKey: string, cancelledRef: { current: boolean }) => {
      if (!placesLibrary) return;

      const { Place } = placesLibrary;

      const searchResponse = await Place.searchByText({
        textQuery: SEARCH_QUERY,
        fields: ['id', 'displayName', 'rating', 'userRatingCount', 'googleMapsURI'],
        maxResultCount: 1,
        language: 'en',
        region: 'IN',
      });

      const matchedPlace = searchResponse.places?.[0];
      if (!matchedPlace) {
        if (!cancelledRef.current) {
          setErrorMessage('Could not locate Enlight Spoken English on Google Maps.');
          setLoading(false);
        }
        return;
      }

      await matchedPlace.fetchFields({
        fields: ['rating', 'userRatingCount', 'reviews', 'googleMapsURI'],
      });

      if (cancelledRef.current) return;

      const placeUri = matchedPlace.googleMapsURI || CONTACT_INFO.mapsUrl;
      setMapsUri(placeUri);

      onSummaryRef.current({
        rating: typeof matchedPlace.rating === 'number' ? matchedPlace.rating : null,
        userRatingCount:
          typeof matchedPlace.userRatingCount === 'number'
            ? matchedPlace.userRatingCount
            : null,
        googleMapsUri: placeUri,
      });

      const liveReviews: ParsedGoogleReview[] = (matchedPlace.reviews ?? [])
        .filter((item) => Boolean(item.text?.trim() || item.authorAttribution?.displayName))
        .map((item, idx) => ({
          id: `${item.authorAttribution?.displayName ?? 'reviewer'}-${idx}`,
          rating: typeof item.rating === 'number' ? item.rating : 5,
          text: item.text?.trim() ?? '',
          relativeTime: item.relativePublishTimeDescription ?? '',
          authorName: item.authorAttribution?.displayName ?? 'Google Reviewer',
          authorUri: item.authorAttribution?.uri ?? null,
          authorPhotoUri: item.authorAttribution?.photoURI ?? null,
          reviewUri: placeUri,
        }));

      setReviews(liveReviews);
      setErrorMessage(null);
      setLoading(false);
      lastFetchedKeyRef.current = requestKey;
    },
    [placesLibrary]
  );

  useEffect(() => {
    if (!placesLibrary) return;

    const requestKey = `${SEARCH_QUERY}::${reloadNonce}`;
    if (lastFetchedKeyRef.current === requestKey) {
      return;
    }

    const cancelledRef = { current: false };
    setLoading(true);
    setErrorMessage(null);

    let activePromise: Promise<void>;
    if (inFlightRef.current && inFlightRef.current.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      activePromise = fetchReviews(requestKey, cancelledRef).catch((err: unknown) => {
        if (cancelledRef.current) return;
        const message =
          err instanceof Error && err.message
            ? 'Unable to load live Google reviews right now.'
            : 'Unable to load live Google reviews right now.';
        setErrorMessage(message);
        setLoading(false);
        lastFetchedKeyRef.current = requestKey;
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    void activePromise.finally(() => {
      if (inFlightRef.current?.key === requestKey) {
        inFlightRef.current = null;
      }
    });

    return () => {
      cancelledRef.current = true;
    };
  }, [placesLibrary, reloadNonce, fetchReviews]);

  if (loading) {
    return (
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6" aria-busy="true">
        {[1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="bg-surface border border-line rounded-xl p-6 sm:p-7 space-y-4 animate-pulse"
          >
            <div className="h-3.5 w-24 bg-slate-200 rounded" />
            <div className="space-y-2">
              <div className="h-3.5 w-full bg-slate-200 rounded" />
              <div className="h-3.5 w-11/12 bg-slate-200 rounded" />
              <div className="h-3.5 w-4/5 bg-slate-200 rounded" />
            </div>
            <div className="pt-4 border-t border-line flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-200" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-28 bg-slate-200 rounded" />
                <div className="h-2.5 w-20 bg-slate-200 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (errorMessage || reviews.length === 0) {
    return (
      <div className="mt-10 bg-surface border border-line rounded-xl p-8 text-center">
        <p className="text-sm text-ink-secondary">
          {errorMessage ?? 'No written reviews were returned from Google for this listing yet.'}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mapsUri}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
          >
            Read reviews on Google Maps
            <ExternalLink className="w-4 h-4" />
          </a>
          {errorMessage && (
            <button
              type="button"
              onClick={() => {
                lastFetchedKeyRef.current = null;
                setReloadNonce((n) => n + 1);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink bg-white border border-line hover:border-ink rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="bg-surface border border-line rounded-xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <StarRow rating={review.rating} />
                {review.relativeTime && (
                  <span className="text-xs text-ink-muted whitespace-nowrap">
                    {review.relativeTime}
                  </span>
                )}
              </div>

              {review.text && (
                <p className="text-[15px] leading-[1.65] text-ink">
                  “{review.text}”
                </p>
              )}
            </div>

            <footer className="mt-6 pt-4 border-t border-line flex items-center gap-3">
              <AuthorAvatar name={review.authorName} photoUri={review.authorPhotoUri} />
              <div className="min-w-0">
                {review.authorUri ? (
                  <a
                    href={review.authorUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-semibold text-ink hover:text-brand transition-colors truncate"
                  >
                    {review.authorName}
                  </a>
                ) : (
                  <div className="text-sm font-semibold text-ink truncate">
                    {review.authorName}
                  </div>
                )}
                <div className="text-xs text-ink-muted">
                  Review from Google
                </div>
              </div>
            </footer>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-5 border-t border-line-subtle text-xs text-ink-muted">
        <span>Reviews sourced live from Google Maps.</span>
        <a
          href={mapsUri}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-brand-hover underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          View all reviews on Google Maps
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

interface LiveGoogleReviewsProps {
  onSummaryLoaded: (summary: LiveReviewSummary) => void;
}

export function LiveGoogleReviews({ onSummaryLoaded }: LiveGoogleReviewsProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="mt-10 bg-surface border border-line rounded-xl p-8 text-center">
        <p className="text-[15px] text-ink-secondary max-w-lg mx-auto leading-[1.6]">
          Read verified student reviews directly on our Google Business Profile to hear from working professionals, graduates, and corporate learners in Pune.
        </p>
        <div className="mt-5">
          <a
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
          >
            Read reviews on Google Maps
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} libraries={['places']} language="en" region="IN">
      <ReviewsFetcher onSummaryLoaded={onSummaryLoaded} />
    </APIProvider>
  );
}
