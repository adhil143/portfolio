"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Lock } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectModal } from "./ProjectModal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Generative AI & RAG",
  "Machine Learning & IoT",
  "Full-Stack & Systems",
  "Blockchain & Security",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Intelligent systems built end-to-end"
          description="Production-minded applications across RAG, autonomous NL-to-SQL, explainable clinical ML, IoT hazard monitoring, and zero-knowledge voting."
        />

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="emerald-card group flex flex-col justify-between rounded-3xl p-5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sage)] rounded-2xl"
                >
                  <ProjectVisual project={project} priority={idx < 3} />
                </button>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    {project.category}
                  </span>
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

                {/* Tech Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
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
                      Private Repo
                    </span>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Details
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
