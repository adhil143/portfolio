"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, TerminalSquare, X } from "lucide-react";
import {
  autocompleteCommand,
  EXAMPLE_COMMANDS,
  runTerminalCommand,
  type TerminalEntrySection,
} from "@/lib/terminal-commands";

interface TerminalHistoryEntry {
  id: string;
  command?: string;
  tone: "normal" | "accent" | "error" | "muted";
  sections: TerminalEntrySection[];
}

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
}

const WELCOME_ENTRY: TerminalHistoryEntry = {
  id: "welcome",
  tone: "accent",
  sections: [
    {
      heading: "Adhil Portfolio Terminal  [v1.0 — Safe Interactive Shell]",
      lines: [
        "Welcome! Type 'help' to see all supported commands, or click an example below.",
        "Shortcuts: Ctrl + ` toggle · ↑/↓ history · Tab autocomplete · Esc exit",
      ],
    },
  ],
};

function makeEntryId() {
  return `term-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function TerminalModal({ open, onClose }: TerminalModalProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [entries, setEntries] = useState<TerminalHistoryEntry[]>([WELCOME_ENTRY]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [draftInput, setDraftInput] = useState("");

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || !scrollRef.current) return;
    scrollRef.current.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [entries, open, prefersReducedMotion]);

  const execute = useCallback(
    (rawCommand: string) => {
      const trimmed = rawCommand.trim();
      const result = runTerminalCommand(trimmed);

      if (trimmed) {
        setCommandHistory((prev) =>
          prev[prev.length - 1] === trimmed ? prev : [...prev, trimmed]
        );
      }
      setHistoryIndex(-1);
      setDraftInput("");
      setInput("");

      if (result.sideEffect?.type === "clear") {
        setEntries([]);
        return;
      }

      if (result.sideEffect?.type === "exit") {
        onClose();
        return;
      }

      setEntries((prev) => [
        ...prev,
        {
          id: makeEntryId(),
          command: trimmed,
          tone: result.tone,
          sections: result.sections,
        },
      ]);

      if (result.sideEffect?.type === "open_external") {
        window.open(result.sideEffect.href, "_blank", "noopener,noreferrer");
      } else if (result.sideEffect?.type === "navigate") {
        const href = result.sideEffect.href;
        window.setTimeout(() => {
          onClose();
          router.push(href);
        }, 160);
      }
    },
    [onClose, router]
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    execute(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      if (commandHistory.length === 0) return;
      event.preventDefault();
      if (historyIndex === -1) {
        setDraftInput(input);
        const nextIdx = commandHistory.length - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      } else if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      if (historyIndex === -1) return;
      event.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInput(draftInput);
      }
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const matches = autocompleteCommand(input);
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setEntries((prev) => [
          ...prev,
          {
            id: makeEntryId(),
            command: input,
            tone: "muted",
            sections: [
              {
                heading: "Matching Commands",
                tags: matches,
              },
            ],
          },
        ]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#051F20]/84 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Portfolio Terminal"
        >
          <motion.div
            initial={
              prefersReducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}
            onClick={(e) => {
              e.stopPropagation();
              const selection = window.getSelection()?.toString();
              if (!selection) {
                inputRef.current?.focus();
              }
            }}
            className="flex h-[82vh] max-h-[680px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#8EB69B]/35 bg-[#051F20] font-mono shadow-[0_32px_90px_-20px_rgba(5,31,32,0.95)]"
          >
            {/* Window Header (3 subtle Emerald Forest controls only) */}
            <div className="flex items-center justify-between gap-3 border-b border-[#8EB69B]/20 bg-[#0B2B26] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-[#235347] border border-[#8EB69B]/40" />
                  <span className="h-3 w-3 rounded-full bg-[#8EB69B]/70" />
                  <span className="h-3 w-3 rounded-full bg-[#DAF1DE]/85" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DAF1DE]">
                  <TerminalSquare className="h-3.5 w-3.5 text-[#8EB69B]" />
                  adhil@portfolio:~
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded-md border border-[#8EB69B]/25 bg-[#051F20]/70 px-2 py-0.5 text-[10px] text-[#8EB69B] sm:inline">
                  Ctrl + `
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Terminal Mode"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#8EB69B]/30 bg-[#163832] px-2.5 py-1 text-xs font-medium text-[#DAF1DE] transition-colors hover:border-[#DAF1DE]/60 hover:bg-[#235347]"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Exit</span>
                </button>
              </div>
            </div>

            {/* Output Scroll Area */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-5 overflow-y-auto px-4 py-5 text-xs leading-relaxed text-[#DAF1DE] sm:px-6 sm:text-[13px]"
            >
              {entries.length === 0 && (
                <p className="text-[#8EB69B]/75">
                  Terminal cleared. Type &apos;help&apos; for available commands.
                </p>
              )}

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-2">
                  {entry.command !== undefined && (
                    <div className="flex flex-wrap items-center gap-x-2">
                      <span className="font-semibold text-[#8EB69B]">
                        adhil@portfolio:~$
                      </span>
                      <span className="text-[#DAF1DE]">{entry.command}</span>
                    </div>
                  )}

                  <div
                    className={`space-y-3 pl-0 sm:pl-2 ${
                      entry.tone === "error"
                        ? "border-l-2 border-[#8EB69B]/60 pl-3 text-[#DAF1DE]"
                        : entry.tone === "muted"
                          ? "text-[#8EB69B]"
                          : "text-[#DAF1DE]/95"
                    }`}
                  >
                    {entry.sections.map((section, idx) => (
                      <div key={`${entry.id}-s-${idx}`} className="space-y-1.5">
                        {section.heading && (
                          <p className="font-semibold text-[#DAF1DE]">
                            {section.heading}
                          </p>
                        )}

                        {section.lines && section.lines.length > 0 && (
                          <div className="space-y-0.5 whitespace-pre-wrap break-words text-[#8EB69B]">
                            {section.lines.map((line, lIdx) => (
                              <p
                                key={`${entry.id}-s-${idx}-l-${lIdx}`}
                                className={
                                  line.startsWith("•") || line.startsWith("help")
                                    ? "text-[#DAF1DE]/90"
                                    : ""
                                }
                              >
                                {line || "\u00A0"}
                              </p>
                            ))}
                          </div>
                        )}

                        {section.tags && section.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {section.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-[#8EB69B]/25 bg-[#0B2B26] px-2 py-0.5 text-[11px] text-[#DAF1DE]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {section.links && section.links.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {section.links.map((link) => {
                              if (link.download) {
                                return (
                                  <a
                                    key={link.label}
                                    href={link.href}
                                    download={link.download}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#8EB69B]/35 bg-[#163832] px-2.5 py-1 text-[11px] font-medium text-[#DAF1DE] transition-colors hover:border-[#DAF1DE] hover:bg-[#235347]"
                                  >
                                    <Download className="h-3 w-3" />
                                    {link.label}
                                  </a>
                                );
                              }

                              if (link.external || link.href.startsWith("mailto:")) {
                                return (
                                  <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    rel={
                                      link.external
                                        ? "noopener noreferrer"
                                        : undefined
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#8EB69B]/35 bg-[#0B2B26] px-2.5 py-1 text-[11px] font-medium text-[#DAF1DE] transition-colors hover:border-[#DAF1DE] hover:bg-[#163832]"
                                  >
                                    {link.label}
                                    {link.external && (
                                      <ArrowUpRight className="h-3 w-3 text-[#8EB69B]" />
                                    )}
                                  </a>
                                );
                              }

                              return (
                                <Link
                                  key={link.label}
                                  href={link.href}
                                  onClick={onClose}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#8EB69B]/35 bg-[#0B2B26] px-2.5 py-1 text-[11px] font-medium text-[#8EB69B] transition-colors hover:border-[#DAF1DE] hover:bg-[#163832] hover:text-[#DAF1DE]"
                                >
                                  {link.label}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Example Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#8EB69B]/15 bg-[#0B2B26]/65 px-4 py-2.5 sm:px-5">
              <span className="mr-1 text-[10px] uppercase tracking-wider text-[#8EB69B]/75">
                Try:
              </span>
              {EXAMPLE_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => execute(cmd)}
                  className="rounded-md border border-[#8EB69B]/25 bg-[#051F20]/80 px-2 py-0.5 text-[11px] text-[#DAF1DE] transition-colors hover:border-[#DAF1DE]/60 hover:bg-[#163832]"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Command Input Prompt */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#8EB69B]/25 bg-[#0B2B26] px-4 py-3.5 sm:px-5"
            >
              <label
                htmlFor="portfolio-terminal-input"
                className="shrink-0 text-xs font-semibold text-[#8EB69B] sm:text-[13px]"
              >
                adhil@portfolio:~$
              </label>
              <div className="relative flex flex-1 items-center">
                <input
                  ref={inputRef}
                  id="portfolio-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (historyIndex !== -1) setHistoryIndex(-1);
                  }}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="type a command (e.g. help)"
                  className="w-full bg-transparent text-xs text-[#DAF1DE] caret-[#DAF1DE] placeholder:text-[#8EB69B]/45 focus:outline-none sm:text-[13px]"
                />
                {!input && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 inline-block h-4 w-2 bg-[#8EB69B]/80 ${
                      prefersReducedMotion ? "opacity-70" : "animate-pulse"
                    }`}
                  />
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
