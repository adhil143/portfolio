"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ResumePreviewModal } from "./ResumePreviewModal";
import {
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { ARCHITECTURES } from "@/data/architectures";

const FEATURED_RECRUITER_SLUGS = [
  "devcrew-ai",
  "tutortalk",
  "askdb",
  "ultron",
] as const;

const SKILL_GROUP_MAP = [
  { label: "Programming Languages", ids: ["languages"] },
  { label: "AI/ML & Agentic AI", ids: ["aiml", "genai"] },
  { label: "Backend & Frontend", ids: ["backend", "frontend"] },
  { label: "Databases & Infrastructure", ids: ["databases"] },
  { label: "Developer Tools & Platforms", ids: ["tools"] },
] as const;

export function RecruiterView() {
  const prefersReducedMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const featuredProjects = FEATURED_RECRUITER_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const architectureSlugs = new Set(ARCHITECTURES.map((a) => a.projectSlug));

  const skillGroups = SKILL_GROUP_MAP.map((group) => ({
    label: group.label,
    items: SKILL_CATEGORIES.filter((cat) =>
      (group.ids as readonly string[]).includes(cat.id)
    ).flatMap((cat) => cat.items),
  }));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const motionProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, ease: "easeOut" as const, delay },
        };

  return (
    <div className="relative z-10 min-h-screen">
      {/* Minimal Recruiter Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#051F20]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sage)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] font-mono text-sm font-bold text-[var(--text-primary)]">
                A
              </span>
              <span className="hidden text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:inline">
                Adhil<span className="text-[var(--text-secondary)]">.dev</span>
              </span>
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-mint)]">
              <Briefcase className="h-3 w-3 text-[var(--accent-sage)]" />
              Recruiter Mode
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="btn-secondary hidden items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold sm:inline-flex"
            >
              <Eye className="h-3.5 w-3.5" />
              View CV
            </button>
            <a
              href={PERSONAL_INFO.contact.resumePath}
              download="Adhil_Resume.pdf"
              className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Resume</span>
              <span className="sm:hidden">CV</span>
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit Recruiter Mode</span>
              <span className="sm:hidden">Exit</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        {/* 1. Professional Introduction */}
        <motion.section
          {...motionProps(0)}
          className="emerald-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#051F20]">
                <Image
                  src="/images/avatar.jpg"
                  alt="Adhil — AI/ML Engineer and Software Developer"
                  fill
                  priority
                  sizes="80px"
                  className="object-cover object-center"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" />
                  Open to AI/ML, Software &amp; Full-Stack Opportunities
                </div>
                <h1 className="mt-2.5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                  {PERSONAL_INFO.title}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                  {PERSONAL_INFO.contact.location} · B.E. CSE Class of{" "}
                  {PERSONAL_INFO.education.graduationYear} · CGPA{" "}
                  {PERSONAL_INFO.education.cgpa}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
            {PERSONAL_INFO.introduction}
          </p>

          {/* Quick Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-6">
            <a
              href={PERSONAL_INFO.contact.resumePath}
              download="Adhil_Resume.pdf"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Eye className="h-4 w-4" />
              Preview Resume
            </button>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Mail className="h-4 w-4" />
              {PERSONAL_INFO.contact.email}
            </a>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              aria-label="Copy email address"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              title="Copy email"
            >
              {copiedEmail ? (
                <Check className="h-4 w-4 text-[var(--accent-mint)]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </motion.section>

        {/* 2. Education & Key Snapshot */}
        <motion.section
          {...motionProps(0.06)}
          className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="emerald-card rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  {PERSONAL_INFO.education.degree}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {PERSONAL_INFO.education.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  Graduation: {PERSONAL_INFO.education.graduationYear}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-deepest)]/70 px-3.5 py-2 text-right">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  CGPA
                </p>
                <p className="font-mono text-base font-bold text-[var(--text-primary)]">
                  {PERSONAL_INFO.education.cgpa}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {PERSONAL_INFO.higherSecondary.qualification}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {PERSONAL_INFO.higherSecondary.institution}
                  </p>
                </div>
                <span className="font-mono text-[var(--text-muted)]">
                  {PERSONAL_INFO.higherSecondary.score} ·{" "}
                  {PERSONAL_INFO.higherSecondary.period}
                </span>
              </div>
            </div>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Award className="h-4 w-4" />
              Verified Highlights
            </div>
            <ul className="mt-4 space-y-2.5">
              {PERSONAL_INFO.achievements.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 3. Experience */}
        <motion.section {...motionProps(0.1)} className="space-y-4">
          <div className="flex items-center justify-between gap-2 px-1">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Briefcase className="h-4 w-4" />
              Experience
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {EXPERIENCES.length} Internships
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="emerald-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-secondary)]">
                        {exp.company}
                      </p>
                    </div>
                    <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-primary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 4. Featured Projects */}
        <motion.section {...motionProps(0.14)} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Layers className="h-4 w-4" />
              Featured Projects
            </h2>
            <div className="flex items-center gap-3 text-xs">
              <Link
                href="/architecture"
                className="font-mono text-[var(--accent-sage)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                Architecture Explorer
              </Link>
              <Link
                href="/work"
                className="font-mono text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                View all {PROJECTS.length} →
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="emerald-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                    {project.timeline && (
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {project.timeline}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-[var(--text-primary)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent-mint)]"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>

                  <dl className="mt-4 space-y-2.5 text-xs leading-relaxed">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                        Problem
                      </dt>
                      <dd className="mt-0.5 text-[var(--text-secondary)]">
                        {project.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                        Solution
                      </dt>
                      <dd className="mt-0.5 text-[var(--text-primary)]">
                        {project.solution}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium"
                      >
                        Live
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {architectureSlugs.has(project.slug) && (
                      <Link
                        href={`/architecture?project=${project.slug}`}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-2.5 py-1.5 font-mono text-[11px] text-[var(--accent-sage)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        Architecture
                      </Link>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-primary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 5. Technical Skills */}
        <motion.section
          {...motionProps(0.18)}
          className="emerald-card rounded-3xl p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              Technical Skills
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              Click any skill to inspect matching projects
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {group.label}
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <Link
                      key={skill.name}
                      href={`/work?tech=${encodeURIComponent(skill.name)}`}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/70"
                    >
                      {skill.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 6. Quick Contact Footer CTA */}
        <motion.section
          {...motionProps(0.22)}
          className="glass-surface flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Ready to connect?
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Reach out directly for AI/ML Engineer, Software Developer, or
              Full-Stack opportunities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <Mail className="h-4 w-4" />
              Email Adhil
            </a>
            <Link
              href="/architecture"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <Layers className="h-4 w-4" />
              Architecture
            </Link>
            <Link
              href="/lab"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Engineering Lab
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Full Portfolio
            </Link>
          </div>
        </motion.section>
      </main>

      <ResumePreviewModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
