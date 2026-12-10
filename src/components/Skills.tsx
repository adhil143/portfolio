"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  aiml: BrainCircuit,
  databases: Database,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Engineering stack & capabilities"
          description="Interactive overview of the languages, frameworks, AI pipelines, and data tools I use to ship full-stack intelligent products."
        />

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`relative rounded-xl border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedCategory === "all"
                ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm"
                : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Capabilities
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
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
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
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`emerald-card rounded-3xl p-6 ${
                    selectedCategory !== "all" || category.id === "aiml"
                      ? "md:col-span-2"
                      : ""
                  }`}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 text-[var(--accent-sage)]">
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
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {category.items.length} tools
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                    {category.items.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-3.5 py-3 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/70"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm font-medium text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]/60 transition-colors group-hover:bg-[var(--accent-mint)]" />
                        </div>
                        <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                          {skill.tag}
                        </p>
                      </motion.div>
                    ))}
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

