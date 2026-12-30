import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ArchitectureExplorer } from "@/components/ArchitectureExplorer";

export const metadata: Metadata = {
  title: "Architecture Explorer — Inside the Systems I Build",
  description:
    "Interactive source-grounded architecture explorer for DevCrew AI, TutorTalk, AskDB, and ULTRON. Inspect nodes, directional data flows, API routes, safety guards, and storage layers.",
};

function ArchitectureFallback() {
  return (
    <div className="space-y-6">
      <div className="emerald-card h-14 animate-pulse rounded-2xl" />
      <div className="grid gap-6 lg:grid-cols-[1.55fr_0.95fr]">
        <div className="emerald-card h-[480px] animate-pulse rounded-3xl" />
        <div className="emerald-card h-[480px] animate-pulse rounded-3xl" />
      </div>
    </div>
  );
}

export default function ArchitecturePage() {
  return (
    <div className="relative min-h-screen">
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Work
        </Link>

        <header className="mt-8 mb-10 max-w-3xl border-b border-[var(--border-subtle)] pb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            Interactive Architecture Explorer
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            <span className="mint-gradient-text">Inside the Systems I Build</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Explore the real, source-code-grounded architecture of my flagship AI
            and software engineering systems. Switch projects, zoom and pan the
            graph, and select any component to inspect its exact responsibility,
            inputs, outputs, technologies, and communication paths.
          </p>
        </header>

        <Suspense fallback={<ArchitectureFallback />}>
          <ArchitectureExplorer />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
