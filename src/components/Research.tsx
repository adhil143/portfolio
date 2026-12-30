"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, FileText, FlaskConical, ShieldCheck } from "lucide-react";
import { RESEARCH_PAPERS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Research() {
  return (
    <section id="research" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Research & Publications"
          title="Research-driven engineering"
          description="Explorations combining explainable machine learning, cryptographic privacy, and verifiable decentralized architectures."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {RESEARCH_PAPERS.map((paper, idx) => {
            const Icon =
              paper.id.includes("icdies")
                ? Cpu
                : paper.id.includes("cvd")
                  ? FlaskConical
                  : ShieldCheck;
            return (
              <motion.article
                key={paper.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="emerald-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      <Icon className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      {paper.domain}
                    </span>
                    {paper.venue && (
                      <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                        {paper.venue}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-snug text-[var(--text-primary)]">
                    {paper.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {paper.summary}
                  </p>

                  <div className="mt-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                      Methodology &amp; Scope
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {paper.methodology.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {paper.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <FileText className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                    {paper.publicationStatus}
                  </span>

                  <div className="flex items-center gap-2">
                    {paper.pdfUrl && (
                      <a
                        href={paper.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                      >
                        Read PDF
                      </a>
                    )}
                    <Link
                      href={`/projects/${paper.relatedProjectSlug}`}
                      className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      View Implementation
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

