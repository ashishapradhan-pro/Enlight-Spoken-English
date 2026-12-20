import { useState } from 'react';
import {
  CURRICULUM_MODULES,
  LEARNING_TIMELINE,
  METHOD_COMPARISON,
  SITE_IMAGES,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function CurriculumSection() {
  const [activeModuleId, setActiveModuleId] = useState(CURRICULUM_MODULES[0].id);

  const activeModule =
    CURRICULUM_MODULES.find((mod) => mod.id === activeModuleId) ?? CURRICULUM_MODULES[0];

  return (
    <section id="curriculum" className="bg-canvas py-20 sm:py-24 border-b border-line-subtle">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand mb-2">One Course, Many Skills</p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.15] text-ink">
            Five practical modules built for everyday speaking.
          </h2>
          <p className="mt-4 text-base leading-[1.65] text-ink-secondary">
            Explore what happens across our 45 live sessions—moving systematically from clear sentence construction to confident client calls, presentations, and interviews.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div
            role="tablist"
            aria-label="Course curriculum modules"
            className="lg:col-span-4 border-t border-line"
          >
            {CURRICULUM_MODULES.map((mod) => {
              const isActive = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`w-full text-left py-4 px-3 border-b border-line flex items-baseline gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-brand ${
                    isActive
                      ? 'bg-brand-soft/70 text-ink'
                      : 'bg-transparent text-ink-secondary hover:bg-surface hover:text-ink'
                  }`}
                >
                  <span
                    className={`text-xs font-semibold tabular-nums shrink-0 ${
                      isActive ? 'text-brand' : 'text-ink-muted'
                    }`}
                  >
                    {mod.index}.
                  </span>
                  <span className="font-display text-base font-semibold leading-snug">
                    {mod.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-8 bg-surface border border-line rounded-xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-ink-muted mb-3">
              <span className="tabular-nums font-medium text-brand">Module {activeModule.index}</span>
              <span aria-hidden="true">·</span>
              <span>Included in Flagship Batch &amp; 1-on-1 Coaching</span>
            </div>

            <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-ink">
              {activeModule.title}
            </h3>

            <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-secondary">
              {activeModule.focusLine}
            </p>

            <div className="mt-6 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {activeModule.topics.map((topic, idx) => (
                <div key={topic} className="flex items-start gap-2.5 text-sm leading-[1.55] text-ink">
                  <span className="text-xs font-medium text-ink-muted tabular-nums mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{topic}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-semibold text-ink-muted mb-1.5">
                  How we practice in class
                </h4>
                <p className="text-sm leading-[1.6] text-ink-secondary">
                  {activeModule.practiceMethod}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-ink-muted mb-1.5">
                  Practical outcome
                </h4>
                <p className="text-sm leading-[1.6] text-ink-secondary">
                  {activeModule.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-line-subtle grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-brand mb-2">Your ~4-Month Progression</p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Steady weekly momentum from foundation to stage readiness.
            </h3>

            <div className="mt-8 space-y-6">
              {LEARNING_TIMELINE.map((phase) => (
                <div key={phase.month} className="pb-6 border-b border-line last:border-b-0 last:pb-0">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-semibold text-brand tabular-nums shrink-0">
                      {phase.month}
                    </span>
                    <h4 className="font-display text-lg font-bold text-ink">{phase.title}</h4>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-secondary leading-[1.6]">
                    {phase.focus}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted leading-[1.6]">
                    {phase.milestones.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-line bg-surface">
              <ResilientImage
                src={SITE_IMAGES.curriculumDiscussion}
                alt="Confident young Indian professional leading a small-group English presentation and discussion"
                fallbackTitle="Small-Group Discussion Practice"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="border-t border-line pt-5">
              <h4 className="font-display text-base font-bold text-ink mb-4">
                Why learners switch to Enlight
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-line text-xs text-ink-muted">
                      <th className="py-2 pr-4 font-medium">Focus</th>
                      <th className="py-2 pr-4 font-medium">Typical Class</th>
                      <th className="py-2 font-medium text-ink">Enlight Method</th>
                    </tr>
                  </thead>
                  <tbody>
                    {METHOD_COMPARISON.map((row) => (
                      <tr key={row.dimension} className="border-b border-line-subtle last:border-b-0 align-top">
                        <td className="py-3 pr-4 font-medium text-ink whitespace-nowrap">
                          {row.dimension}
                        </td>
                        <td className="py-3 pr-4 text-ink-muted leading-[1.5]">
                          {row.traditional}
                        </td>
                        <td className="py-3 text-ink-secondary leading-[1.5]">
                          {row.enlight}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
