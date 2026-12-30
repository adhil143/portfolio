import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/AmbientBackground";
import { EngineeringLab } from "@/components/EngineeringLab";
import { LAB_EXPERIMENTS } from "@/data/lab";

export const metadata: Metadata = {
  title: "The Engineering Lab — Experiments, Prototypes & Live Demos",
  description:
    "Explore Adhil's Engineering Lab: AI experiments, mini applications, live interactive demos, research prototypes, and upcoming engineering explorations.",
};

function LabFallback() {
  return (
    <div className="space-y-6">
      <div className="emerald-card h-36 animate-pulse rounded-3xl" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="emerald-card h-64 animate-pulse rounded-3xl" />
        ))}
      </div>
    </div>
  );
}

export default function LabPage() {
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
          Back to Portfolio
        </Link>

        <header className="mt-8 mb-10 max-w-3xl border-b border-[var(--border-subtle)] pb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            <FlaskConical className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            Engineering Lab · {LAB_EXPERIMENTS.length} Entries
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            <span className="mint-gradient-text">The Engineering Lab</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            A space where ideas become experiments, experiments become prototypes,
            and prototypes become something real.
          </p>
        </header>

        <Suspense fallback={<LabFallback />}>
          <EngineeringLab />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
