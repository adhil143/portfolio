"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Calendar, Download, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { MagneticWrapper } from "./MagneticButton";

export function Education() {
  const { education, contact } = PERSONAL_INFO;

  return (
    <section
      id="education"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education & Credentials"
          title="Academic foundation"
          description="Computer Science engineering education grounded in algorithms, software systems, and applied AI."
        />

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Education Timeline Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="emerald-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-deepest)]/70 text-[var(--accent-mint)]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                    Undergraduate Degree
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {education.institution}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-deepest)]/70 px-4 py-2.5 text-right">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  CGPA
                </p>
                <p className="font-mono text-lg font-bold text-[var(--text-primary)]">
                  {education.cgpa}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                Graduated: {education.graduationYear}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                Bengaluru, Karnataka
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {education.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Prominent Resume Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="emerald-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-sage)]">
                Curriculum Vitae
              </span>
              <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                Download Resume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Access a concise, recruiter-ready PDF overview of Adhil&apos;s AI/ML projects,
                internships, academic record, and core technical stack.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <MagneticWrapper className="w-full" strength={0.14}>
                <a
                  href={contact.resumePath}
                  download="Adhil_Resume.pdf"
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </MagneticWrapper>

              <a
                href={contact.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in New Tab
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

