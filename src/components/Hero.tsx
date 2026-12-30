"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Download,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MagneticWrapper } from "./MagneticButton";
import { ResumePreviewModal } from "./ResumePreviewModal";

const FLOATING_TECH = [
  { label: "Python", Icon: Terminal, position: "top-2 left-2 sm:-top-3 sm:-left-6", delay: 0 },
  { label: "RAG / LLMs", Icon: Sparkles, position: "top-12 right-2 sm:top-10 sm:-right-8", delay: 0.4 },
  { label: "ML Systems", Icon: BrainCircuit, position: "bottom-24 left-2 sm:bottom-20 sm:-left-8", delay: 0.8 },
  { label: "SQL & Vector", Icon: Database, position: "-bottom-3 right-4 sm:right-6", delay: 1.1 },
  { label: "Next.js", Icon: Code2, position: "-top-4 right-8 sm:-top-5 sm:right-10", delay: 0.6 },
  { label: "Edge / IoT", Icon: Cpu, position: "bottom-14 right-2 sm:bottom-12 sm:-right-7", delay: 1.4 },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const roles = PERSONAL_INFO.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState<string>(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRole = roles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayed === currentRole) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1850);
    } else if (isDeleting && displayed === "") {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 200);
    } else {
      const nextLength = isDeleting ? displayed.length - 1 : displayed.length + 1;
      timeout = window.setTimeout(
        () => setDisplayed(currentRole.slice(0, nextLength)),
        isDeleting ? 34 : 62
      );
    }

    return () => window.clearTimeout(timeout);
  }, [displayed, isDeleting, prefersReducedMotion, roleIndex, roles]);

  const shownRole = prefersReducedMotion ? roles[0] : displayed;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
        {/* Left: Brand Messaging */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-sage)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-mint)]" />
            </span>
            <span className="font-mono tracking-wide">
              Bengaluru, India · Open to AI/ML &amp; Full-Stack Roles
            </span>
          </div>

          <p className="mb-2 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {PERSONAL_INFO.heroHeading}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            <span className="mint-gradient-text">{PERSONAL_INFO.heroTagline}</span>
          </h1>

          {/* Animated Typing Role */}
          <div
            className="mt-5 flex min-h-[36px] items-center gap-2 font-mono text-base sm:text-lg"
            aria-live="polite"
          >
            <span className="text-[var(--text-secondary)]">&gt;</span>
            <span className="font-medium text-[var(--text-primary)]">{shownRole}</span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-[2px] animate-pulse bg-[var(--accent-sage)]"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PERSONAL_INFO.heroSupporting}
          </p>

          {/* CTAs & Socials */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrapper>
              <Link
                href="/work"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-[0_12px_32px_-12px_rgba(218,241,222,0.35)]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={PERSONAL_INFO.contact.resumePath}
                download="Adhil_Resume.pdf"
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticWrapper>

            <a
              href="#ask-adhil"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
              Ask Adhil
            </a>

            <button
              type="button"
              onClick={() => setResumePreviewOpen(true)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              Preview CV
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <MagneticWrapper strength={0.3}>
                <a
                  href={PERSONAL_INFO.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adhil GitHub Profile"
                  className="emerald-card flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4.5 w-4.5" />
                </a>
              </MagneticWrapper>
              <MagneticWrapper strength={0.3}>
                <a
                  href={PERSONAL_INFO.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Adhil LinkedIn Profile"
                  className="emerald-card flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4.5 w-4.5" />
                </a>
              </MagneticWrapper>
            </div>
          </div>

          {/* Crisp Credential Strip */}
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Education
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                B.E. CSE &apos;26
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Focus
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                AI/ML &amp; GenAI
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Academic CGPA
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                8.5 / 10
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Profile Frame & Floating Tech Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto flex w-full max-w-[380px] items-center justify-center"
        >
          {/* Ambient halo behind profile */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(142,182,155,0.22)_0%,rgba(35,83,71,0.25)_45%,transparent_72%)] blur-2xl"
          />

          {/* Outer orbital ring */}
          <div className="relative flex aspect-square w-full max-w-[330px] items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 shadow-[0_28px_70px_-24px_rgba(5,31,32,0.85)] backdrop-blur-xl">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#051F20]">
              <Image
                src="/images/avatar.jpg"
                alt="Adhil - AI/ML Engineer and Software Developer"
                fill
                priority
                sizes="(max-width: 768px) 280px, 330px"
                className="object-cover object-center transition-transform duration-500 hover:scale-105"
              />
              {/* Subtle emerald tint overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#051F20]/80 via-transparent to-[#235347]/15"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#8EB69B]/25 bg-[#051F20]/85 px-3.5 py-2.5 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#8EB69B]">
                  Active Workspace
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#DAF1DE]">
                  RAG · LLMs · Full-Stack Systems
                </p>
              </div>
            </div>

            {/* Interactive floating technology icons */}
            {FLOATING_TECH.map(({ label, Icon, position, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, y: 0 }
                    : {
                        opacity: 1,
                        y: [0, -6, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.3 }
                    : {
                        opacity: { duration: 0.4, delay: 0.25 + delay * 0.15 },
                        y: {
                          duration: 3.6 + delay * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay,
                        },
                      }
                }
                whileHover={{ scale: 1.08 }}
                className={`emerald-card absolute ${position} z-20 flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 shadow-lg backdrop-blur-md`}
              >
                <Icon className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                <span className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
          Scroll
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
      <ResumePreviewModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </section>
  );
}
