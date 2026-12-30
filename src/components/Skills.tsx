"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  getProjectsForSkill,
  SKILL_CATEGORIES,
  type SkillItem,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  aiml: BrainCircuit,
  genai: Bot,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const matchingProjects = useMemo(() => {
    if (!activeSkill) return [];
    return getProjectsForSkill(activeSkill.name, activeSkill.aliases);
  }, [activeSkill]);

  const handleSkillClick = (skill: SkillItem) => {
    setActiveSkill((prev) => (prev?.name === skill.name ? null : skill));
  };

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Skills connected directly to real projects"
          description="Select any technology below to see the exact projects where I have applied it in production-style builds, research, and internships. No arbitrary proficiency percentages."
        />

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedCategory === "all"
                ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm"
                : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Sparkles;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Skill -> Project Connection Drawer */}
        <AnimatePresence>
          {activeSkill && (
            <motion.div
              key={activeSkill.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="glass-surface mb-8 rounded-3xl p-6 shadow-xl"
              role="region"
              aria-live="polite"
              aria-label={`Projects using ${activeSkill.name}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)]">
                    <Layers className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                    Connected Engineering Work
                  </span>
                  <h3 className="mt-2.5 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    Where I&apos;ve used{" "}
                    <span className="mint-gradient-text">{activeSkill.name}</span>
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {activeSkill.tag} ·{" "}
                    {matchingProjects.length > 0
                      ? `${matchingProjects.length} matching ${
                          matchingProjects.length === 1 ? "project" : "projects"
                        }`
                      : "Core CS / development workflow skill"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {matchingProjects.length > 0 && (
                    <Link
                      href={`/work?tech=${encodeURIComponent(activeSkill.name)}`}
                      className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                    >
                      Filter in Work
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveSkill(null)}
                    aria-label="Clear selected skill"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {matchingProjects.length > 0 ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {matchingProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="emerald-card group flex flex-col justify-between rounded-2xl p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                            {project.category}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-sage)] transition-transform group-hover:translate-x-0.5" />
                        </div>
                        <h4 className="mt-2.5 text-sm font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.subtitle}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {project.technologies.slice(0, 4).join(" · ")}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  I use <strong className="text-[var(--text-primary)]">{activeSkill.name}</strong> across
                  my daily engineering workflow, coursework, and supporting tooling.
                  Explore{" "}
                  <Link
                    href="/work"
                    className="text-[var(--accent-mint)] underline underline-offset-4"
                  >
                    all projects
                  </Link>{" "}
                  to inspect my applied systems.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Sparkles;
              const spanFull =
                selectedCategory !== "all" ||
                category.id === "aiml" ||
                category.id === "genai";

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className={`emerald-card rounded-3xl p-6 ${spanFull ? "md:col-span-2" : ""}`}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 text-[var(--accent-sage)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                          {category.name}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {category.items.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                    {category.items.map((skill) => {
                      const projectCount = getProjectsForSkill(
                        skill.name,
                        skill.aliases
                      ).length;
                      const isSelected = activeSkill?.name === skill.name;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => handleSkillClick(skill)}
                          aria-pressed={isSelected}
                          className={`group rounded-xl border px-3.5 py-3 text-left transition-all ${
                            isSelected
                              ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm"
                              : "border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/70"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <span
                              className={`text-sm font-medium ${
                                isSelected
                                  ? "text-[var(--btn-primary-text)]"
                                  : "text-[var(--text-primary)]"
                              }`}
                            >
                              {skill.name}
                            </span>
                            {projectCount > 0 ? (
                              <span
                                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                                  isSelected
                                    ? "bg-[#051F20]/20 text-[var(--btn-primary-text)]"
                                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-sage)]"
                                }`}
                                title={`${projectCount} connected ${
                                  projectCount === 1 ? "project" : "projects"
                                }`}
                              >
                                {projectCount}
                              </span>
                            ) : (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isSelected
                                    ? "bg-[var(--btn-primary-text)]/60"
                                    : "bg-[var(--accent-sage)]/50"
                                }`}
                              />
                            )}
                          </div>
                          <p
                            className={`mt-1 font-mono text-[10px] ${
                              isSelected
                                ? "opacity-80"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {skill.tag}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
