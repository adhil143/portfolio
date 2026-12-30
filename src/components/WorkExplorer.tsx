"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Filter, Search, X } from "lucide-react";
import {
  getProjectTechnologies,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function WorkExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategoryParam = searchParams.get("category") as ProjectCategory | null;
  const initialCategory =
    initialCategoryParam && PROJECT_CATEGORIES.includes(initialCategoryParam)
      ? initialCategoryParam
      : "All";
  const initialTech = searchParams.get("tech");
  const initialQuery = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(initialCategory);
  const [selectedTech, setSelectedTech] = useState<string | null>(initialTech);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showAllTech, setShowAllTech] = useState(false);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const allTechs = useMemo(() => getProjectTechnologies(), []);
  const visibleTechs = showAllTech ? allTechs : allTechs.slice(0, 12);

  const syncUrl = (nextCategory: ProjectCategory, nextTech: string | null, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextCategory !== "All") params.set("category", nextCategory);
    if (nextTech) params.set("tech", nextTech);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : "/work", { scroll: false });
  };

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    syncUrl(cat, selectedTech, searchQuery);
  };

  const handleTechToggle = (tech: string) => {
    const next =
      selectedTech && selectedTech.toLowerCase() === tech.toLowerCase()
        ? null
        : tech;
    setSelectedTech(next);
    syncUrl(activeCategory, next, searchQuery);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    syncUrl(activeCategory, selectedTech, value);
  };

  const clearAll = () => {
    setActiveCategory("All");
    setSelectedTech(null);
    setSearchQuery("");
    router.replace("/work", { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchCat =
        activeCategory === "All" || project.categories.includes(activeCategory);
      const matchTech =
        !selectedTech ||
        project.technologies.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );
      const matchQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q)) ||
        project.categories.some((c) => c.toLowerCase().includes(q));
      return matchCat && matchTech && matchQuery;
    });
  }, [activeCategory, selectedTech, searchQuery]);

  const hasFilters =
    activeCategory !== "All" || Boolean(selectedTech) || searchQuery.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Control Surface */}
      <div className="emerald-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search */}
          <div className="relative w-full md:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by project name, domain, or technology..."
              aria-label="Search all projects"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">{filtered.length}</strong> /{" "}
              {PROJECTS.length} projects
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <X className="h-3.5 w-3.5" />
                Clear all
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
          <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            <Filter className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            Category
          </p>
          <div
            role="tablist"
            aria-label="Filter work by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "opacity-75" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Chips */}
        <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Filter by Technology
            </p>
            {allTechs.length > 12 && (
              <button
                type="button"
                onClick={() => setShowAllTech((prev) => !prev)}
                className="font-mono text-[11px] text-[var(--accent-sage)] underline-offset-4 hover:underline"
              >
                {showAllTech ? "Show fewer" : `Show all (${allTechs.length})`}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visibleTechs.map((tech) => {
              const active =
                Boolean(selectedTech) &&
                selectedTech!.toLowerCase() === tech.name.toLowerCase();
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => handleTechToggle(tech.name)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60"
                  }`}
                >
                  {tech.name}
                  <span
                    className={`text-[10px] ${
                      active ? "opacity-75" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {tech.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid */}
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
                onSelectTech={handleTechToggle}
                onQuickView={setModalProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="emerald-card rounded-3xl p-12 text-center">
          <p className="text-lg font-semibold text-[var(--text-primary)]">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Adjust your search query or clear the active category and technology filters.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="btn-primary mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            Show All Projects
          </button>
        </div>
      )}

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}
