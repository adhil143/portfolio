"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { MagneticWrapper } from "./MagneticButton";
import { ResumePreviewModal } from "./ResumePreviewModal";

export function Education() {
  const { education, higherSecondary, achievements, contact } = PERSONAL_INFO;
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="education"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education & Resume"
          title="Academic foundation & CV"
          description="Computer Science engineering education grounded in algorithms, software systems, and applied AI."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Education Timeline Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="emerald-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div>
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
                  2022 – {education.graduationYear}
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
            </div>

            {/* Higher Secondary credential */}
            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {higherSecondary.qualification}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {higherSecondary.institution}
                  </p>
                </div>
                <div className="text-right font-mono text-xs">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {higherSecondary.score}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {higherSecondary.period}
                  </p>
                </div>
              </div>
            </div>

            {/* Verified Achievements */}
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                <Award className="h-3.5 w-3.5" />
                Achievements &amp; Highlights
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/40 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Prominent Preview & Download Resume Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="emerald-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-sage)]">
                  Curriculum Vitae
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  1-Page ATS PDF
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                Preview &amp; Download Resume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Inspect Adhil&apos;s complete resume inline or download the PDF copy
                covering experience at Pentagon Space, AskDB, NextHire AI, and
                published ML research.
              </p>

              {/* Inline Mini PDF Preview Thumbnail */}
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label="Open full resume preview"
                className="group relative mt-5 block h-44 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#051F20] text-left transition-colors hover:border-[var(--border-strong)]"
              >
                <iframe
                  src={`${contact.resumePath}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title="Adhil Resume Mini Preview"
                  className="pointer-events-none h-[420px] w-full origin-top scale-100 border-0 opacity-90 transition-opacity group-hover:opacity-100"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#051F20]/95 via-[#051F20]/35 to-transparent p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#DAF1DE]">
                    <FileText className="h-3.5 w-3.5 text-[#8EB69B]" />
                    Adhil_Resume.pdf
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#8EB69B]/40 bg-[#0B2B26]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#DAF1DE]">
                    <Eye className="h-3 w-3" />
                    Preview
                  </span>
                </div>
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              <MagneticWrapper className="w-full" strength={0.14}>
                <a
                  href={contact.resumePath}
                  download="Adhil_Resume.pdf"
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </MagneticWrapper>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="btn-secondary flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview Modal
                </button>
                <a
                  href={contact.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumePreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </section>
  );
}
