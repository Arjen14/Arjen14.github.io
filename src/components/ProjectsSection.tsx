"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Check,
  ExternalLink,
  FolderGit2,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { projects, type ProjectCategory, type ProjectItem } from "@/data/projects";

export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="proyectos" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {t.projectsSection.title}
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              {t.projectsSection.subtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label={t.projectsSection.title}
          >
            {t.projectsSection.filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-muted)] text-[var(--accent-hover)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden transition-colors hover:border-[var(--border-strong)]"
            >
              {/* Visual preview area */}
              <div>
                <div className="relative h-52 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title[lang]}
                      fill
                      className="object-cover object-top"
                    />
                  ) : project.logo ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-zinc-950 p-6">
                      <Image
                        src={project.logo}
                        alt={project.title[lang]}
                        width={200}
                        height={52}
                        className="h-11 w-auto object-contain"
                      />
                      {project.reachLogo && (
                        <div className="flex items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2">
                          <Image
                            src={project.reachLogo}
                            alt="Fluxik Reach"
                            width={32}
                            height={32}
                            className="h-8 w-8 rounded-md object-cover"
                          />
                          <div className="text-left">
                            <p className="text-xs font-semibold text-[var(--text-primary)]">
                              Fluxik Reach
                            </p>
                            <p className="font-mono text-[11px] text-[var(--accent-ai)]">
                              Gemini API · MCP
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--accent-ai)]">
                          <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                          Python · Node.js · Lua
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          CLI / Desktop / Bots
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                          <p className="font-mono text-xs text-[var(--text-primary)]">
                            WoW Chat Translator
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                            winocr · 0-token · .exe
                          </p>
                        </div>
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                          <p className="font-mono text-xs text-[var(--text-primary)]">
                            ArjenP2PBot
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                            Binance P2P · Telegram
                          </p>
                        </div>
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                          <p className="font-mono text-xs text-[var(--text-primary)]">
                            WA Native Service
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                            Express · whatsapp-web.js
                          </p>
                        </div>
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                          <p className="font-mono text-xs text-[var(--text-primary)]">
                            Fiscal Agent & Selenium
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                            SENIAT · CurseForge Lua
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <span className="absolute top-3 right-3 rounded-md border border-[var(--border-strong)] bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-[var(--accent-hover)]">
                    {project.status[lang]}
                  </span>
                </div>

                {/* Card content */}
                <div className="p-6">
                  <p className="font-mono text-xs text-[var(--accent)]">
                    {project.subtitle[lang]}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description[lang]}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights[lang].slice(0, 3).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Tags & Actions */}
              <div className="border-t border-[var(--border-subtle)] px-6 py-4">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projectsSection.liveLabel}</span>
                    </a>
                  )}

                  {project.secondaryUrl && project.secondaryLabel && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ai)] transition-opacity hover:opacity-85"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.secondaryLabel[lang]}</span>
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projectsSection.codeLabel}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>{t.projectsSection.detailsLabel}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {selectedProject.subtitle[lang]}
                </p>
                <h3
                  id="modal-project-title"
                  className="mt-1 text-xl font-bold text-[var(--text-primary)]"
                >
                  {selectedProject.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projectsSection.closeLabel}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProject.secondaryImage && (
              <div className="relative mt-4 h-56 w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <Image
                  src={selectedProject.secondaryImage}
                  alt={selectedProject.title[lang]}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedProject.description[lang]}
            </p>

            <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{t.projectsSection.architectureLabel}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.architectureNote[lang]}
              </p>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                {t.projectsSection.highlightsLabel}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projectsSection.liveLabel}</span>
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projectsSection.codeLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
