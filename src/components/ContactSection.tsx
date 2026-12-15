"use client";

import { useState, type FormEvent } from "react";
import {
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("freelance");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.contactSection.form.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.contactSection.form.errors.email;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.contactSection.form.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const selectedTypeLabel =
    t.contactSection.form.types.find((item) => item.value === inquiryType)?.label ??
    inquiryType;

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[${selectedTypeLabel}] ${name.trim()}`
  )}&body=${encodeURIComponent(
    `Nombre / Name: ${name.trim()}\nEmail: ${email.trim()}\nTipo / Type: ${selectedTypeLabel}\n\n${message.trim()}`
  )}`;

  return (
    <section id="contacto" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.contactSection.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            {t.contactSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {t.contactSection.directTitle}
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-sm text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {profile.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    aria-label={t.contactSection.copyEmail}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                        <span>{t.contactSection.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>{t.contactSection.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-2.5">
                    <FolderGit2 className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    <span>GitHub · @Arjen14</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    <span>LinkedIn · Jean Delgado</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageSquare className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>WhatsApp · {profile.phone}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-xs text-[var(--text-muted)]">
                {profile.location[lang]} · {t.contactSection.availabilityNote}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-muted)] text-[var(--accent)]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {t.contactSection.form.sentTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {t.contactSection.form.sentDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contactSection.form.openMailClient}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]"
                    >
                      {t.contactSection.form.reset}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {t.contactSection.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contactSection.form.namePlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {t.contactSection.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactSection.form.emailPlaceholder}
                        className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {t.contactSection.form.typeLabel}
                    </label>
                    <select
                      id="contact-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                    >
                      {t.contactSection.form.types.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {t.contactSection.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contactSection.form.messagePlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contactSection.form.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
