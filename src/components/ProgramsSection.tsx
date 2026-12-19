import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PROGRAMS,
  type ProgramCategory,
  SITE_IMAGES,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onSelectProgram: (programId: string) => void;
}

const FILTER_OPTIONS: { id: ProgramCategory; label: string }[] = [
  { id: 'all', label: 'All Formats' },
  { id: 'individuals', label: 'For Individuals' },
  { id: 'teams', label: 'Corporate & Exams' },
];

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');

  const visiblePrograms =
    activeCategory === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === activeCategory);

  return (
    <section id="programs" className="bg-surface py-20 sm:py-24 border-b border-line-subtle">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-line">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand mb-2">Training Programs</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.15] text-ink">
              Choose the format that fits your schedule and goal.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter training programs"
            className="inline-flex items-center p-1 bg-white border border-line rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isSelected
                      ? 'bg-ink text-white'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {visiblePrograms.map((program) => {
            const isWide = activeCategory === 'all' && program.featured;
            return (
              <article
                key={program.id}
                className={`${
                  isWide ? 'lg:col-span-7' : activeCategory === 'all' && program.id === 'personal-coaching' ? 'lg:col-span-5' : 'lg:col-span-6'
                } bg-white border border-line rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted mb-4">
                    <span className="font-medium text-ink tabular-nums">{program.index}.</span>
                    <span>{program.formatLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{program.duration}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink">
                    {program.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-ink-muted">{program.audience}</p>

                  <p className="mt-4 text-[15px] leading-[1.65] text-ink-secondary">
                    {program.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 pt-5 border-t border-line-subtle">
                    {program.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-[1.5]">
                        <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-line-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-ink-muted max-w-[38ch]">
                    {program.schedule}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.id)}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      program.featured
                        ? 'bg-brand text-white hover:bg-brand-hover'
                        : 'bg-surface text-ink border border-line hover:bg-white hover:border-ink'
                    }`}
                  >
                    {program.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 bg-white border border-line rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-surface">
            <ResilientImage
              src={SITE_IMAGES.corporateWorkshop}
              alt="Corporate professionals collaborating during a business communication workshop in a bright conference room"
              fallbackTitle="Corporate Communication Workshops"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-sm font-medium text-brand mb-2">For Organizations &amp; Teams</p>
            <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink">
              Upgrade how your team writes, presents, and handles client calls.
            </h3>
            <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary max-w-[58ch]">
              Designed for Pune-based IT firms, engineering teams, and global delivery centers. Every corporate batch is customized around your team’s real emails, meeting formats, and customer conversations.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectProgram('corporate-training')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer underline underline-offset-4"
              >
                Request a custom corporate workshop outline
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
