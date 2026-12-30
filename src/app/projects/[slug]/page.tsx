import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lightbulb,
  Lock,
  Sparkles,
  Wrench,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const relatedProjects = PROJECTS.filter(
    (candidate) =>
      candidate.slug !== project.slug &&
      candidate.categories.some((cat) => project.categories.includes(cat))
  ).slice(0, 3);

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Work
          </Link>

          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Case Study {String(index + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        {/* Header */}
        <header className="mt-8 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.map((cat) => (
              <Link
                key={cat}
                href={`/work?category=${encodeURIComponent(cat)}`}
                className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  cat === project.category
                    ? "border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                }`}
              >
                {cat}
              </Link>
            ))}
            {project.timeline && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                <Calendar className="h-3 w-3 text-[var(--accent-sage)]" />
                {project.timeline}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            <span className="mint-gradient-text">{project.title}</span>
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--text-secondary)]">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <GitHubIcon className="h-4 w-4" />
                View Source on GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
                <Lock className="h-3.5 w-3.5" />
                Private / Research Artifact
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
              >
                <ExternalLink className="h-4 w-4" />
                Open Live Demo
              </a>
            )}
          </div>
        </header>

        {/* Verified Results Strip (only when real results exist) */}
        {project.results && project.results.length > 0 && (
          <section className="mt-8 emerald-card rounded-3xl p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <CheckCircle2 className="h-4 w-4" />
              Verified Outcomes
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.results.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 p-4 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Screenshots Gallery (if available) */}
        {project.screenshots.length > 0 && (
          <section className="mt-10 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Sparkles className="h-4 w-4" />
              Product Screenshots ({project.screenshots.length})
            </div>
            <div className="grid gap-6">
              {project.screenshots.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className="emerald-card overflow-hidden rounded-3xl p-3 sm:p-4"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#051F20]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      priority={idx === 0}
                      loading={idx === 0 ? undefined : "lazy"}
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-contain object-center"
                    />
                  </div>
                  <figcaption className="mt-3 px-2 font-mono text-xs text-[var(--text-secondary)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* System Architecture Flow — ALWAYS rendered */}
        <section className="mt-10 emerald-card rounded-3xl p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Layers className="h-4 w-4" />
              System Architecture Pipeline
            </div>
            <Cpu className="h-4 w-4 text-[var(--accent-sage)]/70" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.architectureNodes.map((node, idx) => (
              <div
                key={node.label}
                className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-mint)]">
                    0{idx + 1}
                  </span>
                  {idx < project.architectureNodes.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-[var(--accent-sage)]/60 lg:block" />
                  )}
                </div>
                <p className="mt-3 font-mono text-xs font-semibold text-[var(--text-primary)]">
                  {node.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Storytelling: Problem, Why I Built It, Solution & Implementation */}
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              01 · Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.problem}
            </p>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              02 · Why I Built It
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.whyBuilt}
            </p>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              03 · Solution &amp; Implementation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.solution}
            </p>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              04 · My Contribution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.contribution}
            </p>
          </div>
        </section>

        {/* Technology Selection Rationale */}
        {project.techRationale.length > 0 && (
          <section className="mt-10 emerald-card rounded-3xl p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Wrench className="h-4 w-4" />
              Why These Technologies Were Selected
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.techRationale.map((item) => (
                <div
                  key={item.tech}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 p-4"
                >
                  <Link
                    href={`/work?tech=${encodeURIComponent(item.tech)}`}
                    className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                  >
                    {item.tech}
                  </Link>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Challenges & Key Learnings */}
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="emerald-card rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <AlertTriangle className="h-4 w-4" />
              Challenges Encountered
            </div>
            <ul className="mt-4 space-y-3">
              {project.challenges.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              <Lightbulb className="h-4 w-4" />
              Key Learnings
            </div>
            <ul className="mt-4 space-y-3">
              {project.learnings.map((item) => (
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
        </section>

        {/* Full Technology Stack — Clickable to filter /work */}
        <section className="mt-10 emerald-card rounded-3xl p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
            Full Technology Stack (Click to Filter Related Work)
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Link
                key={tech}
                href={`/work?tech=${encodeURIComponent(tech)}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/70"
              >
                {tech}
              </Link>
            ))}
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
            <div className="mb-5 flex items-center justify-between gap-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                Related Engineering Work
              </h2>
              <Link
                href="/work"
                className="font-mono text-xs text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
              >
                Browse all {PROJECTS.length}
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="emerald-card group rounded-2xl p-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {rel.category}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-mint)]">
                    {rel.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {rel.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            {prevProject.title}
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            Next: {nextProject.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
