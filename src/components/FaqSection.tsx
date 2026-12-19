import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="bg-surface py-20 sm:py-24 border-b border-line-subtle">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-brand mb-2">Common Questions</p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[-0.02em] leading-[1.15] text-ink">
            Practical answers before you join.
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-ink-secondary">
            Need help picking between a group batch and personal coaching? Reach out below to schedule a quick diagnostic conversation.
          </p>
        </div>

        <div className="lg:col-span-8 border-t border-line">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand rounded-sm"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-ink-muted shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-brand' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-8 text-[15px] leading-[1.65] text-ink-secondary"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
