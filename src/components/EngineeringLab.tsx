"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  ExternalLink,
  FlaskConical,
  Play,
  Search,
  Sparkles,
  TerminalSquare,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { useTerminal } from "./TerminalProvider";
import {
  LAB_CATEGORIES,
  LAB_EXPERIMENTS,
  resolveExperimentLinks,
  type LabCategoryId,
  type LabExperiment,
  type LabStatus,
} from "@/data/lab";

const CATEGORY_ICONS: Record<
  Exclude<LabCategoryId, "all">,
  React.ComponentType<{ className?: string }>
> = {
  "ai-experiments": Sparkles,
  "mini-applications": Cpu,
  "interactive-demos": Play,
  "research-exploration": FlaskConical,
  "upcoming-experiments": Clock,
};

const STATUS_OPTIONS: ("ALL" | LabStatus)[] = [
  "ALL",
  "LIVE",
  "EXPERIMENTAL",
  "COMING SOON",
];

function statusBadgeClasses(status: LabStatus): string {
  switch (status) {
    case "LIVE":
      return "border-[#DAF1DE]/55 bg-[#235347] text-[#DAF1DE]";
    case "EXPERIMENTAL":
      return "border-[#8EB69B]/35 bg-[#163832] text-[#8EB69B]";
    case "COMING SOON":
      return "border-[#8EB69B]/20 bg-[#051F20]/80 text-[#8EB69B]/75";
  }
}

export function EngineeringLab() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const { openTerminal } = useTerminal();

  const initialCatParam = searchParams.get("category") as LabCategoryId | null;
  const validCatIds = new Set<LabCategoryId>([
    "all",
    ...LAB_CATEGORIES.map((c) => c.id),
  ]);
  const initialCategory: LabCategoryId =
    initialCatParam && validCatIds.has(initialCatParam)
      ? initialCatParam
      : "all";

  const [activeCategory, setActiveCategory] =
    useState<LabCategoryId>(initialCategory);
  const [activeStatus, setActiveStatus] = useState<"ALL" | LabStatus>("ALL");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const syncCategoryUrl = (next: LabCategoryId) => {
    setActiveCategory(next);
    const params = new URLSearchParams();
    if (next !== "all") params.set("category", next);
    const qs = params.toString();
    router.replace(qs ? `/lab?${qs}` : "/lab", { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAB_EXPERIMENTS.filter((exp) => {
      const matchCat =
        activeCategory === "all" || exp.category === activeCategory;
      const matchStatus =
        activeStatus === "ALL" || exp.status === activeStatus;
      const matchQuery =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.summary.toLowerCase().includes(q) ||
        exp.technicalFocus.toLowerCase().includes(q) ||
        exp.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchStatus && matchQuery;
    });
  }, [activeCategory, activeStatus, query]);

  const hasFilters =
    activeCategory !== "all" || activeStatus !== "ALL" || query.trim().length > 0;

  const clearFilters = () => {
    setActiveCategory("all");
    setActiveStatus("ALL");
    setQuery("");
    router.replace("/lab", { scroll: false });
  };

  const renderCard = (exp: LabExperiment, idx: number) => {
    const { githubUrl, liveUrl, caseStudyRoute } = resolveExperimentLinks(exp);
    const isExpanded = expandedId === exp.id;
    const categoryMeta = LAB_CATEGORIES.find((c) => c.id === exp.category);
    const Icon = CATEGORY_ICONS[exp.category];

    return (
      <motion.article
        key={exp.id}
        layout={!prefersReducedMotion}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.25,
          delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.18),
        }}
        className="emerald-card flex flex-col justify-between rounded-3xl p-5 sm:p-6"
      >
        <div>
          {/* Top metadata row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              <Icon className="h-3 w-3 text-[var(--accent-sage)]" />
              {categoryMeta?.label}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${statusBadgeClasses(
                exp.status
              )}`}
            >
              {exp.status === "LIVE" && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#DAF1DE]" />
              )}
              {exp.status}
            </span>
          </div>

          {/* Optional verified preview screenshot */}
          {exp.previewImage && (
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#051F20]">
              <Image
                src={exp.previewImage}
                alt={exp.previewAlt || exp.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                className="object-cover object-top"
              />
            </div>
          )}

          <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            {exp.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {exp.summary}
          </p>

          {/* Expandable Lab Technical Notes */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, height: 0 }
                }
                animate={{ opacity: 1, height: "auto" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 p-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                      Technical Focus
                    </p>
                    <p className="mt-1 text-[var(--text-primary)]">
                      {exp.technicalFocus}
                    </p>
                  </div>
                  {exp.whatToExplore && (
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                        What to Explore
                      </p>
                      <p className="mt-1 text-[var(--text-secondary)]">
                        {exp.whatToExplore}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {exp.technologies.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setQuery(tech)}
                title={`Filter lab by ${tech}`}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/60"
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {exp.action === "open-terminal" && (
              <button
                type="button"
                onClick={openTerminal}
                className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
              >
                <TerminalSquare className="h-3.5 w-3.5" />
                Launch Terminal
              </button>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {exp.internalRoute && exp.action !== "open-terminal" && (
              <Link
                href={exp.internalRoute}
                className={`${
                  liveUrl ? "btn-secondary" : "btn-primary"
                } inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold`}
              >
                {exp.internalRoute.startsWith("/architecture")
                  ? "Inspect Graph"
                  : "Try Live"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}

            {!liveUrl &&
              !exp.internalRoute &&
              !githubUrl &&
              caseStudyRoute && (
                <Link
                  href={caseStudyRoute}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
                >
                  Case Study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}

            {exp.status === "COMING SOON" && (
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Planned · Not started yet
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setExpandedId((prev) => (prev === exp.id ? null : exp.id))
            }
            aria-expanded={isExpanded}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {isExpanded ? (
              <>
                Hide Notes
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Lab Notes
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </motion.article>
    );
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Control Surface */}
      <div className="emerald-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search experiments or technologies..."
              aria-label="Search engineering lab experiments"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {STATUS_OPTIONS.map((status) => {
              const active = activeStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveStatus(status)}
                  aria-pressed={active}
                  className={`rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {status === "ALL" ? "All Statuses" : status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
          <div
            role="tablist"
            aria-label="Filter experiments by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => syncCategoryUrl("all")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                activeCategory === "all"
                  ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              All ({LAB_EXPERIMENTS.length})
            </button>

            {LAB_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const active = activeCategory === category.id;
              const count = LAB_EXPERIMENTS.filter(
                (e) => e.category === category.id
              ).length;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => syncCategoryUrl(category.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {category.label}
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

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {filtered.length} / {LAB_EXPERIMENTS.length}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="emerald-card rounded-3xl p-12 text-center">
          <FlaskConical className="mx-auto h-8 w-8 text-[var(--accent-sage)]" />
          <h2 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
            No matching experiments
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Try a different keyword or reset the active category and status
            filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="btn-primary mt-6 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : activeCategory === "all" && !query.trim() && activeStatus === "ALL" ? (
        <div className="space-y-12">
          {LAB_CATEGORIES.map((category) => {
            const items = filtered.filter((e) => e.category === category.id);
            if (items.length === 0) return null;
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <section key={category.id} className="space-y-5">
                <div className="border-b border-[var(--border-subtle)] pb-3">
                  <h2 className="flex items-center gap-2 text-xl font-semibold text-[var(--text-primary)]">
                    <Icon className="h-5 w-5 text-[var(--accent-sage)]" />
                    {category.label}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {category.description}
                  </p>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((exp, idx) => renderCard(exp, idx))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <motion.div
          layout={!prefersReducedMotion}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((exp, idx) => renderCard(exp, idx))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
