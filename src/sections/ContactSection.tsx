import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { isConfiguredValue, siteConfig } from '../config/site.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { uiData } from '../data/ui.data';
import {
  buildMailtoHref,
  buildWhatsAppHref,
  submitContactForm,
  validateContactPayload,
} from '../services/contact.service';
import type {
  ContactPayload,
  ContactValidationErrors,
} from '../types/portfolio.types';

const INITIAL_FORM: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

export function ContactSection() {
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackReady, setFallbackReady] = useState(false);

  const hasEmail = isConfiguredValue(siteConfig.email);
  const hasPhone = isConfiguredValue(siteConfig.phone);
  const hasWhatsapp = isConfiguredValue(siteConfig.whatsappNumber);
  const hasLinkedin = isConfiguredValue(siteConfig.linkedinUrl);

  const getErrorText = (
    field: keyof ContactValidationErrors,
    code: string | undefined,
  ): string | null => {
    if (!code) {
      return null;
    }
    const v = uiData.contact.validation;
    if (field === 'name') {
      return code === 'required' ? t(v.nameRequired) : t(v.nameMinLength);
    }
    if (field === 'email') {
      return code === 'required' ? t(v.emailRequired) : t(v.emailInvalid);
    }
    if (field === 'subject') {
      return code === 'required'
        ? t(v.subjectRequired)
        : t(v.subjectMinLength);
    }
    if (field === 'message') {
      return code === 'required'
        ? t(v.messageRequired)
        : t(v.messageMinLength);
    }
    return null;
  };

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    if (touched[name]) {
      setErrors(validateContactPayload(nextForm));
    }
  };

  const handleFieldBlur = (field: keyof ContactPayload) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateContactPayload(form));
  };

  const handleCopyEmail = async () => {
    if (!hasEmail) {
      showToast(t(uiData.contact.emailUnavailable), 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      showToast(t(uiData.contact.emailCopied), 'success');
    } catch {
      showToast(siteConfig.email, 'info');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    const validationErrors = validateContactPayload(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setFallbackReady(false);

    const result = await submitContactForm(form);
    setIsSubmitting(false);

    if (result.ok) {
      showToast(t(uiData.contact.form.sendSuccess), 'success');
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
      return;
    }

    if (result.mode === 'fallback') {
      setFallbackReady(true);
      return;
    }

    showToast(t(uiData.contact.form.sendErrorNetwork), 'error');
    setFallbackReady(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.contact.eyebrow)}
          title={t(uiData.contact.title)}
          subtitle={t(uiData.contact.subtitle)}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 sm:p-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {t(uiData.contact.directChannelsTitle)}
                </h3>

                <dl className="mt-6 space-y-4">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#0B1120]/75">
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t(uiData.contact.githubLabel)}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={siteConfig.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-ltr font-mono text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                      >
                        github.com/Mustafa-alsalhi
                      </a>
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#0B1120]/75">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {t(uiData.contact.emailLabel)}
                      </dt>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="rounded-md border border-slate-300 px-2 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
                      >
                        {t(uiData.contact.copyEmail)}
                      </button>
                    </div>
                    <dd className="mt-1">
                      {hasEmail ? (
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="font-mono-ltr font-mono text-sm font-medium text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                        >
                          {siteConfig.email}
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {t(uiData.contact.channelSoon)}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#0B1120]/75">
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t(uiData.contact.phoneLabel)}
                    </dt>
                    <dd className="mt-1">
                      {hasPhone ? (
                        <a
                          href={`tel:${siteConfig.phone}`}
                          className="font-mono-ltr font-mono text-sm font-medium text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
                        >
                          {siteConfig.phone}
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {t(uiData.contact.channelSoon)}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#0B1120]/75">
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t(uiData.contact.linkedinLabel)}
                    </dt>
                    <dd className="mt-1">
                      {hasLinkedin ? (
                        <a
                          href={siteConfig.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-sky-600 transition hover:text-sky-500 dark:text-sky-400"
                        >
                          LinkedIn Profile
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {t(uiData.contact.channelSoon)}
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Controlled Contact Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot ?? ''}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t(uiData.contact.form.nameLabel)}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleFieldChange}
                    onBlur={() => handleFieldBlur('name')}
                    placeholder={t(uiData.contact.form.namePlaceholder)}
                    aria-invalid={Boolean(touched.name && errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100"
                  />
                  {touched.name && errors.name && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {getErrorText('name', errors.name)}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t(uiData.contact.form.emailLabel)}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleFieldChange}
                    onBlur={() => handleFieldBlur('email')}
                    placeholder={t(uiData.contact.form.emailPlaceholder)}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      {getErrorText('email', errors.email)}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t(uiData.contact.form.subjectLabel)}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleFieldChange}
                  onBlur={() => handleFieldBlur('subject')}
                  placeholder={t(uiData.contact.form.subjectPlaceholder)}
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100"
                />
                {touched.subject && errors.subject && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {getErrorText('subject', errors.subject)}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t(uiData.contact.form.messageLabel)}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleFieldChange}
                  onBlur={() => handleFieldBlur('message')}
                  placeholder={t(uiData.contact.form.messagePlaceholder)}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-100"
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                    {getErrorText('message', errors.message)}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting
                    ? t(uiData.contact.form.submittingButton)
                    : t(uiData.contact.form.submitButton)}
                </button>
              </div>

              {/* Transparent Fallback Options when contactEndpoint is empty */}
              {fallbackReady && (
                <div
                  role="region"
                  aria-label={t(uiData.contact.form.fallbackTitle)}
                  className="mt-6 rounded-xl border border-sky-500/30 bg-sky-500/8 p-4 text-start"
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t(uiData.contact.form.fallbackTitle)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(uiData.contact.form.fallbackNotice)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {hasEmail && (
                      <a
                        href={buildMailtoHref(form)}
                        className="inline-flex items-center rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-500"
                      >
                        {t(uiData.contact.form.openMailto)}
                      </a>
                    )}
                    {hasWhatsapp && (
                      <a
                        href={buildWhatsAppHref(form)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
                      >
                        {t(uiData.contact.form.openWhatsapp)}
                      </a>
                    )}
                    <a
                      href={siteConfig.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {t(uiData.contact.form.openGithub)}
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
