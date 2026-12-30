import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { WorkExplorer } from "@/components/WorkExplorer";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work — Engineering Projects & Case Studies",
  description:
    "Explore Adhil's complete portfolio across AI/ML, Generative AI, RAG, Backend, Full-Stack, IoT, Blockchain, and Research — filterable by category and technology.",
};

function WorkExplorerFallback() {
  return (
    <div className="space-y-6">
      <div className="emerald-card h-44 animate-pulse rounded-3xl" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="emerald-card h-80 animate-pulse rounded-3xl" />
        ))}
      </div>
    </div>
  );
}

export default function WorkPage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <header className="mt-8 mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-8">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
              Selected Work · {PROJECTS.length} Projects
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              <span className="mint-gradient-text">Systems, Models &amp; Products</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Search and filter every project by domain or technology to inspect
              architecture pipelines, engineering trade-offs, challenges, and
              verified outcomes.
            </p>
          </div>

          <Link
            href="/#ask-adhil"
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            Ask AI About These Projects
          </Link>
        </header>

        <Suspense fallback={<WorkExplorerFallback />}>
          <WorkExplorer />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
