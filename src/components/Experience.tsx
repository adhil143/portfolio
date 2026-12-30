"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { EXPERIENCES, PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title="Applied engineering & ML internships"
          description="Practical experience translating machine learning workflows and software engineering fundamentals into dependable code."
        />

        <div className="relative space-y-8 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-[var(--border-subtle)] sm:before:left-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Timeline marker */}
              <div className="absolute top-6 left-1.5 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent-mint)] shadow-sm sm:left-2.5">
                <Briefcase className="h-4 w-4" />
              </div>

              <div className="emerald-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      {exp.status}
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {exp.company}
                    </p>
                  </div>

                  <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {exp.summary}
                </p>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  {/* Responsibilities */}
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Learning Outcomes & Tech */}
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                        Learning Outcomes
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {exp.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                        Technologies Used
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {exp.relatedProjectSlugs && exp.relatedProjectSlugs.length > 0 && (
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Built Here:
                    </span>
                    {exp.relatedProjectSlugs.map((slug) => {
                      const project = PROJECTS.find((p) => p.slug === slug);
                      if (!project) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="btn-secondary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium"
                        >
                          {project.title}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

