"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { MagneticWrapper } from "./MagneticButton";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    showMailtoFallback?: boolean;
  }>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please enter a short subject.";
    }
    if (message.trim().length < 10) {
      next.message = "Please share a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitState({ type: "idle" });

    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        configured?: boolean;
      };

      if (!res.ok || !json.ok) {
        setSubmitState({
          type: "error",
          text:
            json.error ||
            "Could not send message right now. Please try direct email.",
          showMailtoFallback: json.configured === false,
        });
        return;
      }

      setSubmitState({
        type: "success",
        text: json.message || "Thank you! Your message has been sent to Adhil.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error while submitting form. Please try emailing directly.",
        showMailtoFallback: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.contact.email}?subject=${encodeURIComponent(
    subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Hi Adhil,\n\n${message}\n\nBest,\n${name}${email ? ` (${email})` : ""}`
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Have an Idea? Let's Build Something Intelligent."
          description="Open to AI/ML engineering roles, full-stack product opportunities, startup collaborations, and technical conversations."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <div className="emerald-card rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 text-[var(--accent-mint)]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.contact.email}`}
                      className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)] hover:underline sm:text-base"
                    >
                      {PERSONAL_INFO.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
              {copied && (
                <p className="mt-2 font-mono text-[11px] text-[var(--accent-sage)]">
                  Copied email to clipboard.
                </p>
              )}
            </div>

            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="emerald-card group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 text-[var(--accent-mint)]">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    linkedin.com/in/adhil11
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="emerald-card group flex items-center justify-between rounded-3xl p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 text-[var(--accent-mint)]">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    github.com/adhil143
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="emerald-card rounded-3xl p-6 sm:p-8"
          >
            {/* Honeypot hidden field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[var(--accent-mint)]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[var(--accent-mint)]">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role inquiry, AI project collaboration, etc."
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-[var(--accent-mint)]">{errors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the problem, team, or opportunity..."
                required
                className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[var(--accent-mint)]">{errors.message}</p>
              )}
            </div>

            {/* Feedback Banner */}
            {submitState.type !== "idle" && (
              <div
                role="status"
                className={`mt-5 flex flex-col gap-3 rounded-2xl border p-4 text-xs sm:text-sm ${
                  submitState.type === "success"
                    ? "border-[var(--accent-sage)] bg-[var(--bg-elevated)]/70 text-[var(--text-primary)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-deepest)]/85 text-[var(--text-secondary)]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submitState.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-mint)]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--accent-sage)]" />
                  )}
                  <span>{submitState.text}</span>
                </div>

                {submitState.showMailtoFallback && (
                  <div>
                    <a
                      href={mailtoHref}
                      className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email Client
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Secured server-side delivery · No credentials exposed
              </p>

              <MagneticWrapper strength={0.16}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </MagneticWrapper>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
