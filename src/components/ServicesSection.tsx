"use client";

import { motion } from "framer-motion";
import { Bot, Check, Layers, Server, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const serviceIcons = {
  saas: Layers,
  "erp-pos": ShoppingBag,
  "ai-automation": Bot,
  "cloud-devops": Server,
} as const;

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="servicios"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.servicesSection.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            {t.servicesSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {t.servicesSection.services.map((service, index) => {
            const Icon = serviceIcons[service.id as keyof typeof serviceIcons] ?? Layers;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-muted)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Education & Background */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              {t.servicesSection.backgroundTitle}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {t.servicesSection.backgroundSubtitle}
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {t.servicesSection.backgroundItems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <span className="font-mono text-xs text-[var(--accent)]">
                  {item.period}
                </span>
                <h4 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                  {item.org}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
