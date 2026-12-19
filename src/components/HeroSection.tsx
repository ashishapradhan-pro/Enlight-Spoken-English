import { ArrowRight } from 'lucide-react';
import { HERO_FACTS, SITE_IMAGES } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookDemo: () => void;
}

export function HeroSection({ onBookDemo }: HeroSectionProps) {
  return (
    <section id="top" className="bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-line-subtle">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-sm text-ink-muted mb-5">
              Karve Nagar, Pune <span aria-hidden="true" className="mx-1.5">·</span> Online &amp; Offline <span aria-hidden="true" className="mx-1.5">·</span> Since 2017
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-ink max-w-xl">
              Speak clearly in every meeting, interview, and presentation.
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-ink-secondary max-w-[54ch]">
              Practical spoken English, business communication, and confidence training led by Ashish Pradhan. Built for working professionals, graduates, and corporate teams who want real fluency—not rote textbook grammar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Book Free Demo Session
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#programs"
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-ink hover:text-brand transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] underline underline-offset-4 decoration-slate-300 hover:decoration-brand"
              >
                Explore programs
              </a>
            </div>

            <p className="mt-6 text-xs text-ink-muted">
              One Course, Many Skills: Grammar, phonetics, group discussions, email etiquette &amp; mock interviews.
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[440px] rounded-xl overflow-hidden border border-line bg-surface">
              <ResilientImage
                src={SITE_IMAGES.heroCoaching}
                alt="Small group of Indian professionals participating in an interactive spoken English coaching session"
                fallbackTitle="Interactive Small-Batch Coaching"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-ink tabular-nums">
                {fact.value}
              </div>
              <div className="mt-1 text-sm font-medium text-ink-secondary">{fact.label}</div>
              <div className="mt-0.5 text-xs text-ink-muted">{fact.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
