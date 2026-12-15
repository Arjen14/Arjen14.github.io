"use client";

import { motion } from "framer-motion";
import { Cloud, Cpu, Database, Layout } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const categoryIcons = {
  frontend: Layout,
  backend: Database,
  ai: Cpu,
  infra: Cloud,
} as const;

export function StackSection() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.stackSection.title}
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            {t.stackSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.stackSection.categories.map((category, index) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons] ?? Layout;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-3">
                  <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
