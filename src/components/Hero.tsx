"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, CheckCircle2, Cpu, Globe, Mail, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profile } from "@/data/portfolio";

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative border-b border-[var(--border-subtle)] bg-grid-subtle">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-muted)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-hover)]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[var(--accent-hover)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
              >
                <Mail className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.location[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-[var(--accent-ai)]" aria-hidden="true" />
                {profile.role[lang]}
              </span>
            </div>
          </motion.div>

          {/* Right column: Technical Profile Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                    {t.hero.panelTitle}
                  </h2>
                </div>
                <span className="rounded-md bg-[var(--accent-ai-muted)] px-2 py-0.5 font-mono text-xs text-[var(--accent-ai)]">
                  AI + Full-Stack
                </span>
              </div>

              <dl className="mt-4 space-y-4">
                {t.hero.panelItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-[var(--border-subtle)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="font-mono text-xs text-[var(--text-muted)]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                {t.hero.panelFooter}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
