"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MagneticWrapper } from "./MagneticButton";

const subscribeNoop = () => () => {};

const QUICK_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/#skills" },
  { label: "Ask Adhil", href: "/#ask-adhil" },
  { label: "Research", href: "/#research" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  const currentYear = useSyncExternalStore(
    subscribeNoop,
    () => new Date().getFullYear(),
    () => 2026
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Designed &amp; Built by Adhil.
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
              &copy; {currentYear} Adhil · AI/ML Engineer &amp; Software Developer
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]"
          >
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="emerald-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="emerald-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              aria-label="Email Adhil"
              className="emerald-card flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <MagneticWrapper strength={0.22}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="btn-secondary ml-2 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                Top
              </button>
            </MagneticWrapper>
          </div>
        </div>
      </div>
    </footer>
  );
}
