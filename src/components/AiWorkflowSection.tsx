"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Building2, Check, Cpu, Rocket, Workflow } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const pillarIcons = {
  "ai-dev": Cpu,
  "ai-product": Bot,
  "ai-mcp": Workflow,
} as const;

export function AiWorkflowSection() {
  const { t } = useLanguage();

  return (
    <section
      id="ia-enfoque"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.aiSection.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            {t.aiSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.aiSection.pillars.map((pillar, index) => {
            const Icon = pillarIcons[pillar.id as keyof typeof pillarIcons] ?? Cpu;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-ai)]/30 bg-[var(--accent-ai-muted)] text-[var(--accent-ai)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Engagement Tracks: Companies vs Freelance */}
        <div className="mt-14">
          <h3 className="text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
            {t.aiSection.tracksTitle}
          </h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {t.aiSection.tracks.map((track, index) => {
              const Icon = index === 0 ? Building2 : Rocket;
              return (
                <div
                  key={track.title}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{track.audience}</span>
                    </div>
                    <h4 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
                      {track.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {track.description}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {track.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <span>{track.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
