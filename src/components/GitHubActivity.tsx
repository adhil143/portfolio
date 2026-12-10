"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GitFork,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface GitHubData {
  profile: {
    login: string;
    name: string;
    bio: string | null;
    avatarUrl: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    location: string | null;
  };
  stats: {
    totalStars: number;
    totalForks: number;
    languages: { name: string; count: number }[];
  };
  recentRepos: {
    id: number;
    name: string;
    htmlUrl: string;
    homepage: string | null;
    description: string | null;
    language: string | null;
    stars: number;
    forks: number;
    updatedAt: string;
  }[];
  recentEvents: {
    id: string;
    type: string;
    repo: string;
    createdAt: string;
  }[];
  fetchedAt: string;
}

const LANGUAGE_SWATCHES = [
  "#DAF1DE",
  "#8EB69B",
  "#235347",
  "#163832",
  "#5D8A72",
  "#A9CCB4",
];

function formatEventLabel(type: string) {
  switch (type) {
    case "PushEvent":
      return "Pushed commits to";
    case "CreateEvent":
      return "Created branch/repo in";
    case "WatchEvent":
      return "Starred";
    case "ForkEvent":
      return "Forked";
    case "PullRequestEvent":
      return "Pull request in";
    default:
      return `${type.replace("Event", "")} on`;
  }
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function GitHubActivity() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGitHub = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github");
      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }
      const json = (await res.json()) as GitHubData;
      setData(json);
    } catch {
      setError("Live GitHub metrics are temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then(async (res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return (await res.json()) as GitHubData;
      })
      .then((json) => {
        if (active) {
          setData(json);
          setError(null);
        }
      })
      .catch(() => {
        if (active) {
          setError("Live GitHub metrics are temporarily unavailable.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const totalLangRepos =
    data?.stats.languages.reduce((acc, item) => acc + item.count, 0) || 1;

  return (
    <section
      id="github"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/45 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="GitHub Activity"
            title="Open-source footprint & repositories"
            description="Live data fetched directly from the GitHub API for @adhil143."
          />

          <a
            href={PERSONAL_INFO.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary mb-12 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            <GitHubIcon className="h-4 w-4" />
            View @adhil143
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="emerald-card h-80 animate-pulse rounded-3xl p-6" />
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="emerald-card h-36 animate-pulse rounded-2xl p-5"
                />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="emerald-card flex flex-col items-center justify-between gap-4 rounded-3xl p-8 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-6 w-6 shrink-0 text-[var(--accent-sage)]" />
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {error}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  You can retry or browse repositories directly on GitHub.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={loadGitHub}
                className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
              <a
                href={PERSONAL_INFO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Open GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Loaded State */}
        {!loading && !error && data && (
          <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left Column: Profile Card + Languages + Recent Activity */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="emerald-card rounded-3xl p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#051F20]">
                    <Image
                      src="/images/avatar.jpg"
                      alt={`${data.profile.name} GitHub avatar`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold text-[var(--text-primary)]">
                      {data.profile.name}
                    </h3>
                    <p className="font-mono text-xs text-[var(--accent-sage)]">
                      @{data.profile.login}
                    </p>
                  </div>
                </div>

                {data.profile.bio && (
                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {data.profile.bio}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)] pt-5">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      Repos
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {data.profile.publicRepos}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Users className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      Followers
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {data.profile.followers}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/50 p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <Star className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      Stars
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {data.stats.totalStars}
                    </p>
                  </div>
                </div>

                {/* Language Distribution */}
                {data.stats.languages.length > 0 && (
                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-sage)]">
                      Primary Repository Languages
                    </p>
                    <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-deepest)]">
                      {data.stats.languages.map((lang, idx) => (
                        <div
                          key={lang.name}
                          style={{
                            width: `${(lang.count / totalLangRepos) * 100}%`,
                            backgroundColor:
                              LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length],
                          }}
                          title={`${lang.name}: ${lang.count} repositories`}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                      {data.stats.languages.map((lang, idx) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          <span
                            className="h-2 w-2 rounded-full border border-[var(--border-subtle)]"
                            style={{
                              backgroundColor:
                                LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length],
                            }}
                          />
                          {lang.name} ({lang.count})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Recent Public Events */}
              {data.recentEvents.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="emerald-card rounded-3xl p-6"
                >
                  <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                    <Activity className="h-4 w-4" />
                    Recent Public Activity
                  </div>
                  <ul className="space-y-3">
                    {data.recentEvents.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5 text-xs last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-start gap-2">
                          <GitBranch className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                          <span className="text-[var(--text-primary)]">
                            {formatEventLabel(ev.type)}{" "}
                            <span className="font-mono text-[var(--text-secondary)]">
                              {ev.repo}
                            </span>
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)]">
                          {formatDate(ev.createdAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>

            {/* Right Column: Recent Public Repositories */}
            <div className="grid gap-4 sm:grid-cols-2">
              {data.recentRepos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="emerald-card group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:underline">
                        {repo.name}
                      </h4>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {repo.description ||
                        "Public repository hosted on GitHub under @adhil143."}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--text-primary)]">
                      {repo.language || "Code"}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        {repo.forks}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
