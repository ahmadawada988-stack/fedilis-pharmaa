import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  Phone,
  Truck,
} from 'lucide-react';
import { SITE_CONTACT, type SiteContent } from '../i18n/content';

interface SavedInquiry {
  reference: string;
  subject: string;
  facility: string;
  manager: string;
  district: string;
  channel: string;
  phone: string;
  email: string;
  message: string;
  submittedAt: string;
}

interface ContactPageProps {
  content: SiteContent['contact'];
  prefillMessage?: string;
}

const STORAGE_KEY = 'fidelis_pharma_inquiries';

function loadInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as SavedInquiry[]) : [];
  } catch {
    return [];
  }
}

function ChannelIcon({ icon }: { icon: 'phone' | 'mail' | 'truck' }) {
  const cls = 'h-6 w-6';
  switch (icon) {
    case 'phone':
      return <Phone className={cls} aria-hidden="true" />;
    case 'mail':
      return <Mail className={cls} aria-hidden="true" />;
    case 'truck':
      return <Truck className={cls} aria-hidden="true" />;
  }
}

export function ContactPage({ content, prefillMessage = '' }: ContactPageProps) {
  const [subject, setSubject] = useState(content.form.subjects[0].value);
  const [facility, setFacility] = useState('');
  const [manager, setManager] = useState('');
  const [district, setDistrict] = useState(content.form.districts[0].value);
  const [channel, setChannel] = useState(content.form.channels[0].value);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(prefillMessage);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [history, setHistory] = useState<SavedInquiry[]>(loadInquiries);

  // Sync select values if language switched
  useEffect(() => {
    setSubject(content.form.subjects[0].value);
    setDistrict(content.form.districts[0].value);
    setChannel(content.form.channels[0].value);
  }, [content.form.subjects, content.form.districts, content.form.channels]);

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
  }, [prefillMessage]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};
    const trimmedFacility = facility.trim();
    const trimmedManager = manager.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFacility) nextErrors.facility = content.form.validationError;
    if (!trimmedManager) nextErrors.manager = content.form.validationError;

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone || phoneDigits.length < 8) {
      nextErrors.phone = content.form.invalidPhone;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      nextErrors.email = content.form.invalidEmail;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = Math.floor(1000 + Math.random() * 9000);
    const inquiry: SavedInquiry = {
      reference: `${content.form.refPrefix}-2026-${code}`,
      subject,
      facility: trimmedFacility,
      manager: trimmedManager,
      district,
      channel,
      phone: trimmedPhone,
      email: trimmedEmail,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString(),
    };

    const nextHistory = [inquiry, ...history].slice(0, 5);
    setHistory(nextHistory);
    setSubmitted(inquiry);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setFacility('');
    setManager('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors gracefully
    }
  };

  const buildMailtoHref = (inquiry: SavedInquiry) => {
    const mailSubject = `[${inquiry.reference}] ${inquiry.subject} — ${inquiry.facility}`;
    const bodyLines = [
      `Reference: ${inquiry.reference}`,
      `Facility: ${inquiry.facility}`,
      `Contact: ${inquiry.manager}`,
      `Location: ${inquiry.district}`,
      `Reply channel: ${inquiry.channel}`,
      `Phone / WhatsApp: ${inquiry.phone}`,
      `Email: ${inquiry.email}`,
      '',
      inquiry.message || 'Catalog and pricing request.',
    ];
    return `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  return (
    <main className="flex-1">
      {/* 1. Contact Hero */}
      <section className="bg-navy py-16 text-light-inverse-on-surface lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="font-label text-label-md font-semibold tracking-wider text-dark-secondary">
              {content.hero.eyebrow}
            </p>
            <h1 className="text-balance font-display text-display-lg-mobile font-normal text-white sm:text-5xl lg:text-display-lg">
              {content.hero.title}
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-dark-on-surface-variant">
              {content.hero.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col gap-5 rounded-2xl border border-dark-outline-variant bg-dark-surface-container p-8">
              <p className="text-pretty font-body text-body-md text-dark-on-surface-variant">
                {content.hero.cardText}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dark-outline-variant pt-4">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="font-mono text-mono-md tabular-nums text-dark-secondary transition-colors hover:text-white"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
                <span className="text-dark-outline" aria-hidden="true">
                  ·
                </span>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="font-body text-body-md text-white transition-colors hover:text-dark-secondary"
                >
                  {SITE_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Local Support Channels */}
      <section className="border-b border-light-outline-variant bg-light-surface py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-label text-label-md font-semibold tracking-wider text-deep-teal">
              {content.channels.eyebrow}
            </p>
            <h2 className="text-balance font-display text-display-md-mobile text-light-on-surface sm:text-display-md">
              {content.channels.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {content.channels.items.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col justify-between gap-6 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-mist text-deep-teal">
                    <ChannelIcon icon={item.icon} />
                  </div>
                  <h3 className="font-title text-title-md font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-col gap-1 border-t border-light-outline-variant pt-4">
                  {item.primaryHref ? (
                    <a
                      href={item.primaryHref}
                      className={`text-navy transition-colors hover:text-deep-teal ${
                        item.primaryMono
                          ? 'font-mono text-mono-md font-medium tabular-nums'
                          : 'font-title text-title-md font-semibold'
                      }`}
                    >
                      {item.primaryText}
                    </a>
                  ) : (
                    <span className="font-title text-title-md font-semibold text-navy">
                      {item.primaryText}
                    </span>
                  )}
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {item.secondaryText}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Service Coverage & Inquiry Form */}
      <section id="form" className="bg-mist py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Regional Coverage */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <p className="font-label text-label-md font-semibold tracking-wider text-light-on-secondary-container">
              {content.coverage.eyebrow}
            </p>
            <h2 className="text-balance font-display text-display-md-mobile text-navy sm:text-display-md">
              {content.coverage.title}
            </h2>
            <p className="text-pretty font-body text-body-md text-slate">
              {content.coverage.description}
            </p>

            <div className="flex flex-col gap-4 rounded-xl border border-light-outline-variant bg-light-surface p-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-label text-label-md font-semibold text-deep-teal">
                  {content.coverage.listLabel}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {content.coverage.hint}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {content.coverage.areas.map((area) => {
                  const isSelected = district === area.districtValue;
                  return (
                    <button
                      key={area.label}
                      type="button"
                      onClick={() => setDistrict(area.districtValue)}
                      className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-1.5 font-label text-label-md font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                        isSelected
                          ? 'border-navy bg-navy text-white'
                          : 'border-light-outline-variant bg-light-surface-container-low text-navy hover:border-deep-teal hover:text-deep-teal'
                      }`}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {history.length > 0 && (
              <div className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-label text-label-md font-semibold text-navy">
                    {content.form.recentTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="cursor-pointer font-label text-label-sm font-medium text-light-on-surface-variant transition-colors hover:text-light-error"
                  >
                    {content.form.clearHistoryBtn}
                  </button>
                </div>
                <ul className="divide-y divide-light-outline-variant">
                  {history.map((item) => (
                    <li
                      key={item.reference}
                      className="flex items-center justify-between gap-3 py-2.5 text-body-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-navy">
                          {item.facility}
                        </p>
                        <p className="truncate text-light-on-surface-variant">
                          {item.subject} · {item.district}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-label-sm tabular-nums text-deep-teal">
                        {item.reference}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Interactive Form */}
          <div className="flex flex-col gap-6 rounded-2xl border border-light-outline-variant bg-light-surface p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-md font-semibold text-navy">
                {content.form.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {content.form.subtitle}
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="flex flex-col gap-5 rounded-xl border border-deep-teal/30 bg-mist p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-deep-teal"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="font-title text-title-md font-semibold text-navy">
                      {content.form.successMessage}
                    </p>
                    <p className="font-body text-body-sm text-light-on-secondary-container">
                      {content.form.refLabel}:{' '}
                      <span className="font-mono font-medium tabular-nums">
                        {submitted.reference}
                      </span>{' '}
                      · {content.form.savedNote}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-light-outline-variant pt-4">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-light-primary px-5 py-2.5 font-label text-label-lg font-semibold text-white transition-colors hover:bg-deep-teal"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{content.form.openEmailBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-light-outline-variant bg-light-surface px-5 py-2.5 font-label text-label-lg font-semibold text-navy transition-colors hover:border-deep-teal hover:text-deep-teal"
                  >
                    {content.form.newRequestBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="subject"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.subjectLabel}
                  </label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="form-field"
                  >
                    {content.form.subjects.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="facility"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.facilityLabel} *
                  </label>
                  <input
                    id="facility"
                    type="text"
                    required
                    value={facility}
                    onChange={(e) => {
                      setFacility(e.target.value);
                      if (errors.facility) {
                        setErrors((prev) => ({ ...prev, facility: '' }));
                      }
                    }}
                    placeholder={content.form.facilityPlaceholder}
                    aria-invalid={Boolean(errors.facility)}
                    className="form-field"
                  />
                  {errors.facility && (
                    <p className="font-body text-body-sm text-light-error">
                      {errors.facility}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="manager"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.managerLabel} *
                  </label>
                  <input
                    id="manager"
                    type="text"
                    required
                    value={manager}
                    onChange={(e) => {
                      setManager(e.target.value);
                      if (errors.manager) {
                        setErrors((prev) => ({ ...prev, manager: '' }));
                      }
                    }}
                    placeholder={content.form.managerPlaceholder}
                    aria-invalid={Boolean(errors.manager)}
                    className="form-field"
                  />
                  {errors.manager && (
                    <p className="font-body text-body-sm text-light-error">
                      {errors.manager}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="district"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.districtLabel}
                  </label>
                  <select
                    id="district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="form-field"
                  >
                    {content.form.districts.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="channel"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.channelLabel}
                  </label>
                  <select
                    id="channel"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="form-field"
                  >
                    {content.form.channels.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.phoneLabel} *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: '' }));
                      }
                    }}
                    placeholder={content.form.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="form-field"
                  />
                  {errors.phone && (
                    <p className="font-body text-body-sm text-light-error">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.emailLabel} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: '' }));
                      }
                    }}
                    placeholder={content.form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="form-field"
                  />
                  {errors.email && (
                    <p className="font-body text-body-sm text-light-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="font-label text-label-md font-semibold text-navy"
                  >
                    {content.form.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={content.form.messagePlaceholder}
                    className="form-field resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-light-primary px-6 py-3 font-label text-label-lg font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    {content.form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
