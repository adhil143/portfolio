"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Cpu, Layers, Lightbulb, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const HIGHLIGHT_ICONS = [Cpu, Layers, Bot, Lightbulb];

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="From CS fundamentals to intelligent software products"
          description="Turning complex AI and engineering ideas into dependable, user-centered systems."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          {/* Left: Animated Engineer Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="emerald-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-mint)]">
                  <Terminal className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    adhil.profile.json
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    Engineering Snapshot
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                Class of 2026
              </span>
            </div>

            <pre className="mt-5 overflow-x-auto font-mono text-xs leading-6 text-[var(--text-secondary)] sm:text-[13px]">
              <code>
{`{
  "name": "Adhil",
  "role": "AI/ML & Full-Stack Engineer",
  "education": {
    "degree": "B.E. Computer Science",
    "institution": "RR Institute of Technology",
    "location": "Bengaluru",
    "cgpa": "8.5 / 10"
  },
  "coreFocus": [
    "Retrieval-Augmented Generation",
    "LLM Applications & Agents",
    "Explainable Machine Learning",
    "Full-Stack Product Engineering"
  ],
  "mindset": "Ship practical intelligence."
}`}
              </code>
            </pre>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
              {["RAG Pipelines", "Agentic Workflows", "Explainable AI", "Next.js + FastAPI"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right: Narrative + Technical Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              <p className="text-[var(--text-primary)] font-medium leading-relaxed">
                {PERSONAL_INFO.introduction}
              </p>
              <p>
                My engineering journey started with core Computer Science foundations—data
                structures, relational databases, and system design—and naturally evolved into
                building end-to-end AI applications that solve real problems for students,
                analysts, clinicians, and everyday users.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {PERSONAL_INFO.aboutHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="emerald-card rounded-2xl p-5"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 text-[var(--accent-sage)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

