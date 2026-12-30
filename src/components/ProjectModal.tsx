"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [shotSelection, setShotSelection] = useState<{
    slug: string;
    index: number;
  }>({ slug: "", index: 0 });

  const activeShot =
    project && shotSelection.slug === project.slug ? shotSelection.index : 0;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051F20]/82 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Screenshot Carousel OR Architecture Diagram */}
            <div className="mt-6">
              {project.screenshots.length > 0 ? (
                <div className="space-y-3">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#051F20]">
                    <Image
                      src={project.screenshots[activeShot].src}
                      alt={project.screenshots[activeShot].alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 820px"
                      className="object-contain object-center"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[var(--text-secondary)]">
                      {project.screenshots[activeShot].caption}
                    </p>
                    {project.screenshots.length > 1 && (
                      <div className="flex items-center gap-2">
                        {project.screenshots.map((shot, i) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() =>
                              setShotSelection({ slug: project.slug, index: i })
                            }
                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              activeShot === i
                                ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                                : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            View {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#051F20] p-5">
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8EB69B]">
                    <Layers className="h-4 w-4" />
                    System Architecture Pipeline
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {project.architectureNodes.map((node, index) => (
                      <div
                        key={node.label}
                        className="rounded-xl border border-[#8EB69B]/25 bg-[#0B2B26] p-3.5"
                      >
                        <p className="font-mono text-xs font-semibold text-[#DAF1DE]">
                          0{index + 1}. {node.label}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#8EB69B]">
                          {node.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Problem / Solution / Contribution */}
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                  Problem Statement
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                  Engineered Solution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.solution}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 p-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                  My Contribution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.contribution}
                </p>
              </div>
            </div>

            {/* Verified Outcomes (when available) */}
            {project.results && project.results.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/40 p-4">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-mint)]">
                  Verified Outcomes
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  {project.results.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stack & Actions */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Link
                    key={tech}
                    href={`/work?tech=${encodeURIComponent(tech)}`}
                    onClick={onClose}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    {tech}
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    GitHub Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-3.5 py-2 font-mono text-xs text-[var(--text-muted)]">
                    Private / Research Codebase
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}

                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Full Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
