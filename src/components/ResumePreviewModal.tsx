"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumePreviewModal({ open, onClose }: ResumePreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const resumePath = PERSONAL_INFO.contact.resumePath;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051F20]/85 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-mint)]">
                  <FileText className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3
                    id="resume-preview-title"
                    className="text-sm font-semibold text-[var(--text-primary)] sm:text-base"
                  >
                    Adhil_Resume.pdf
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    AI/ML Engineer · Software Developer · Full-Stack Developer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                </a>
                <a
                  href={resumePath}
                  download="Adhil_Resume.pdf"
                  className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="relative flex-1 bg-[#051F20] p-2 sm:p-4">
              <object
                data={`${resumePath}#view=FitH`}
                type="application/pdf"
                aria-label="Adhil Resume PDF Preview"
                className="h-full w-full rounded-2xl border border-[var(--border-subtle)] bg-[#0B2B26]"
              >
                <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <FileText className="h-10 w-10 text-[#8EB69B]" />
                  <div>
                    <p className="text-base font-semibold text-[#DAF1DE]">
                      Inline PDF preview is unavailable on this browser.
                    </p>
                    <p className="mt-1 text-sm text-[#8EB69B]">
                      Use the buttons below to open or download Adhil&apos;s resume directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open in New Tab
                    </a>
                    <a
                      href={resumePath}
                      download="Adhil_Resume.pdf"
                      className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

