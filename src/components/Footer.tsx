import { CONTACT_INFO } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-line py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-line">
          <div className="max-w-sm">
            <a href="#top" className="inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-ink">
              <img
                src="/assets/aistudio/ENLIGHT_logo_500_X_500_c36d7e1c.png"
                alt="Enlight Spoken English logo"
                className="h-12 w-12 rounded-full object-contain shrink-0"
              />
              <span>{CONTACT_INFO.brandName}</span>
            </a>
            <p className="mt-2.5 text-sm leading-[1.6] text-ink-secondary">
              Practical spoken English, business communication, interview prep, and corporate training in Karve Nagar, Pune and live online since {CONTACT_INFO.establishedYear}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm">
            <div>
              <h3 className="font-semibold text-ink mb-3">Navigate</h3>
              <ul className="space-y-2 text-ink-secondary">
                <li>
                  <a href="#programs" className="hover:text-ink transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-ink transition-colors">
                    Curriculum
                  </a>
                </li>
                <li>
                  <a href="#trainer" className="hover:text-ink transition-colors">
                    Trainer
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-ink transition-colors">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-ink transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-ink mb-3">Contact</h3>
              <ul className="space-y-2 text-ink-secondary">
                <li>
                  <a href={`tel:${CONTACT_INFO.phonePrimaryRaw}`} className="hover:text-ink transition-colors tabular-nums">
                    {CONTACT_INFO.phonePrimary}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-ink transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="text-xs text-ink-muted pt-1 leading-[1.5]">
                  Karve Nagar, Lane No. 2
                  <br />
                  Pune 411052, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.</p>
          <p>{CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
