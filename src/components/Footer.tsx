"use client";

import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/portfolio";

export function Footer() {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {t.footer.builtWith}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            © 2026 {profile.name}. {t.footer.rights}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[var(--text-secondary)]">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </div>
    </footer>
  );
}
