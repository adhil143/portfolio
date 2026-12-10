import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Lock,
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
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-[var(--border-subtle)] pb-8">
          <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
            {project.category}
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.title}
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
                Source Private / Research Artifact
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

        {/* Visual Showcase */}
        <section className="mt-10">
          {project.screenshots.length > 0 ? (
            <div className="grid gap-6">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="emerald-card overflow-hidden rounded-3xl p-3 sm:p-4"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#051F20]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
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
          ) : (
            <div className="emerald-card rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                <Layers className="h-4 w-4" />
                System Architecture Flow
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {project.architectureNodes.map((node, idx) => (
                  <div
                    key={node.label}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 p-4"
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                      0{idx + 1}. {node.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Engineering Breakdown */}
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.problem}
            </p>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              Solution Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.solution}
            </p>
          </div>

          <div className="emerald-card rounded-3xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
              My Contribution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.contribution}
            </p>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="mt-10 emerald-card rounded-3xl p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
            Technologies Used
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-[var(--border-subtle)] pt-8">
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Continue Exploring
          </span>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium"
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
