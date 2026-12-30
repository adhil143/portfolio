"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const isFiltering =
      activeCategory !== "All" || Boolean(selectedTech) || q.length > 0;

    return PROJECTS.filter((project) => {
      if (!isFiltering && !project.featured) return false;
      const matchesCategory =
        activeCategory === "All" ||
        project.categories.includes(activeCategory);
      const matchesTech =
        !selectedTech ||
        project.technologies.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase()
        );
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesTech && matchesQuery;
    });
  }, [activeCategory, searchQuery, selectedTech]);

  const hasActiveFilters =
    activeCategory !== "All" || searchQuery.trim().length > 0 || Boolean(selectedTech);

  const clearFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSelectedTech(null);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Intelligent systems built end-to-end"
            description="Production-minded applications across RAG, autonomous NL-to-SQL, AI career coaching, explainable clinical ML, IoT hazard prediction, and zero-knowledge voting."
          />

          <Link
            href="/work"
            className="btn-secondary mb-12 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            Explore Full Work Archive
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or technologies..."
                aria-label="Search featured projects"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              {selectedTech && (
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-sage)] bg-[var(--bg-elevated)]/70 px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                >
                  Tech: {selectedTech}
                  <X className="h-3 w-3" />
                </button>
              )}
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {hasActiveFilters
                  ? `Matching ${filtered.length} of ${PROJECTS.length}`
                  : `Featured ${filtered.length} of ${PROJECTS.length}`}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-mono text-[11px] text-[var(--accent-sage)] underline-offset-4 hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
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
        </div>

        {/* Project Cards Grid */}
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={idx}
                  priority={idx < 3}
                  activeTech={selectedTech}
                  onSelectTech={(tech) =>
                    setSelectedTech((prev) =>
                      prev?.toLowerCase() === tech.toLowerCase() ? null : tech
                    )
                  }
                  onQuickView={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="emerald-card rounded-3xl p-10 text-center">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              No projects match those filters.
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Try a different keyword or clear the active category/technology filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn-primary mt-5 rounded-xl px-5 py-2.5 text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
