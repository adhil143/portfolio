"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Eye, Lock } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  priority?: boolean;
  activeTech?: string | null;
  onSelectTech?: (tech: string) => void;
  onQuickView?: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index = 0,
  priority = false,
  activeTech,
  onSelectTech,
  onQuickView,
}: ProjectCardProps) {
  const maxTags = 5;
  const shownTech = project.technologies.slice(0, maxTags);
  const remainingCount = project.technologies.length - maxTags;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      whileHover={{ y: -4 }}
      className="emerald-card group flex flex-col justify-between rounded-3xl p-5"
    >
      <div>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Read ${project.title} case study`}
          className="block w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sage)]"
        >
          <ProjectVisual project={project} priority={priority} />
        </Link>

        {/* Category labels */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  cat === project.category
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 text-[var(--text-secondary)]"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
          {project.timeline && (
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {project.timeline}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-[var(--text-secondary)]"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
          {project.subtitle}
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        {/* Verified result highlight if available */}
        {project.results && project.results[0] && (
          <div className="mt-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 px-3 py-2 font-mono text-[11px] leading-snug text-[var(--accent-mint)]">
            {project.results[0]}
          </div>
        )}

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {shownTech.map((tech) => {
            const isMatched =
              activeTech &&
              activeTech.toLowerCase() === tech.toLowerCase();

            if (onSelectTech) {
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onSelectTech(tech)}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    isMatched
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60"
                  }`}
                >
                  {tech}
                </button>
              );
            }

            return (
              <Link
                key={tech}
                href={`/work?tech=${encodeURIComponent(tech)}`}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60"
              >
                {tech}
              </Link>
            );
          })}
          {remainingCount > 0 && (
            <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/35 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
              +{remainingCount} more
            </span>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-center gap-2">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <span
              title="Repository not published publicly"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/40 px-3 py-1.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              <Lock className="h-3 w-3" />
              Private
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(project)}
              aria-label={`Quick view ${project.title}`}
              title="Quick preview"
              className="btn-secondary inline-flex h-8 w-8 items-center justify-center rounded-xl"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
          >
            Case Study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
