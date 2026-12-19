import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, PROGRAMS } from '../data/siteContent';

type PreferredMode = 'Online' | 'Offline (Pune)' | 'Hybrid';

interface SavedEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  programId: string;
  programTitle: string;
  mode: PreferredMode;
  goal: string;
  submittedAt: string;
}

interface ContactSectionProps {
  selectedProgramId: string;
  onProgramChange: (programId: string) => void;
}

const STORAGE_KEY = 'enlight_demo_enquiries_v1';
const MODE_OPTIONS: PreferredMode[] = ['Online', 'Offline (Pune)', 'Hybrid'];

export function ContactSection({ selectedProgramId, onProgramChange }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [mode, setMode] = useState<PreferredMode>('Hybrid');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [latestEnquiry, setLatestEnquiry] = useState<SavedEnquiry | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedEnquiry[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLatestEnquiry(parsed[0]);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phonePrimary);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback: ignore silently if clipboard API is unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address, or leave it blank.');
      return;
    }

    const matchedProgram =
      PROGRAMS.find((p) => p.id === selectedProgramId) ?? PROGRAMS[0];

    const newEnquiry: SavedEnquiry = {
      id: `enq-${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      programId: matchedProgram.id,
      programTitle: matchedProgram.title,
      mode,
      goal: goal.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as SavedEnquiry[]) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newEnquiry, ...existing].slice(0, 5)));
    } catch {
      // Ignore storage write issues
    }

    setError('');
    setLatestEnquiry(newEnquiry);
    setName('');
    setPhone('');
    setEmail('');
    setGoal('');
  };

  const buildWhatsAppHref = (enquiry?: SavedEnquiry | null) => {
    const text = enquiry
      ? `Hello Ashish, I requested a free demo session for ${enquiry.programTitle} (${enquiry.mode}). My name is ${enquiry.name}.`
      : 'Hello, I would like to enquire about Spoken English batches and a free demo session.';
    return `https://wa.me/${CONTACT_INFO.whatsappRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="bg-canvas py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-brand mb-2">Free Demo &amp; Contact</p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.15] text-ink">
            Start with a free demo session.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.65] text-ink-secondary">
            Discuss your current goals, experience our small-batch teaching approach, and get exact timings and fee details before enrolling.
          </p>

          <div className="mt-8 border-t border-line space-y-0">
            <div className="py-4 border-b border-line flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-ink-muted shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs text-ink-muted">Phone</div>
                  <a
                    href={`tel:${CONTACT_INFO.phonePrimaryRaw}`}
                    className="text-sm font-semibold text-ink hover:text-brand transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phonePrimary}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink border border-line rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label="Copy phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-brand" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="py-4 border-b border-line flex items-start gap-3">
              <MessageCircle className="w-4 h-4 text-ink-muted shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-ink-muted">WhatsApp</div>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-ink hover:text-brand transition-colors tabular-nums inline-flex items-center gap-1.5"
                >
                  {CONTACT_INFO.whatsappNumber}
                  <ExternalLink className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="py-4 border-b border-line flex items-start gap-3">
              <Mail className="w-4 h-4 text-ink-muted shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-ink-muted">Email</div>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm font-semibold text-ink hover:text-brand transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="py-4 border-b border-line flex items-start gap-3">
              <MapPin className="w-4 h-4 text-ink-muted shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-ink-muted">Pune Classroom</div>
                <p className="text-sm text-ink leading-[1.55]">
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                  <br />
                  {CONTACT_INFO.cityPostal}
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">{CONTACT_INFO.hours}</p>
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover underline underline-offset-4"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8">
            {latestEnquiry ? (
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-brand mb-3">
                  <Check className="w-4 h-4" />
                  Demo request saved
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Thank you, {latestEnquiry.name}.
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                  Your enquiry details are recorded below. For the fastest batch confirmation, send this summary straight to WhatsApp or call {CONTACT_INFO.phonePrimary}.
                </p>

                <dl className="mt-6 border-t border-line text-sm">
                  <div className="py-3 border-b border-line flex justify-between gap-4">
                    <dt className="text-ink-muted">Program</dt>
                    <dd className="font-medium text-ink text-right">{latestEnquiry.programTitle}</dd>
                  </div>
                  <div className="py-3 border-b border-line flex justify-between gap-4">
                    <dt className="text-ink-muted">Preferred Mode</dt>
                    <dd className="font-medium text-ink text-right">{latestEnquiry.mode}</dd>
                  </div>
                  <div className="py-3 border-b border-line flex justify-between gap-4">
                    <dt className="text-ink-muted">Phone / WhatsApp</dt>
                    <dd className="font-medium text-ink tabular-nums text-right">{latestEnquiry.phone}</dd>
                  </div>
                  {latestEnquiry.email && (
                    <div className="py-3 border-b border-line flex justify-between gap-4">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="font-medium text-ink text-right">{latestEnquiry.email}</dd>
                    </div>
                  )}
                  <div className="py-3 border-b border-line flex justify-between gap-4">
                    <dt className="text-ink-muted">Recorded</dt>
                    <dd className="font-medium text-ink tabular-nums text-right">{latestEnquiry.submittedAt}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppHref(latestEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    Send on WhatsApp
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLatestEnquiry(null)}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-ink bg-white border border-line hover:border-ink rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Request your free demo session
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    Fields marked * are required.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-name" className="block text-sm font-medium text-ink mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Priya Kulkarni"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-line rounded-lg text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/25 focus:border-brand transition-colors min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-phone" className="block text-sm font-medium text-ink mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-line rounded-lg text-ink placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-brand/25 focus:border-brand transition-colors min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-email" className="block text-sm font-medium text-ink mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-line rounded-lg text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/25 focus:border-brand transition-colors min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-program" className="block text-sm font-medium text-ink mb-1.5">
                      Program
                    </label>
                    <select
                      id="demo-program"
                      value={selectedProgramId}
                      onChange={(e) => onProgramChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-line rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-brand/25 focus:border-brand transition-colors min-h-[44px]"
                    >
                      {PROGRAMS.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-medium text-ink mb-1.5">
                    Preferred Mode
                  </span>
                  <div className="grid grid-cols-3 gap-2 p-1 bg-white border border-line rounded-lg">
                    {MODE_OPTIONS.map((option) => {
                      const active = mode === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setMode(option)}
                          className={`py-2 px-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                            active
                              ? 'bg-ink text-white'
                              : 'text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-goal" className="block text-sm font-medium text-ink mb-1.5">
                    Your Goal (Optional)
                  </label>
                  <textarea
                    id="demo-goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g., Speaking fluently on client calls, upcoming job interviews, or corporate team training"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-line rounded-lg text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/25 focus:border-brand transition-colors resize-none"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Book Free Demo Session
                  </button>
                  <span className="text-xs text-ink-muted">
                    Also available directly on WhatsApp.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
