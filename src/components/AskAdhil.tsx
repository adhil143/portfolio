"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  Mail,
  Mic,
  RotateCcw,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Summarize Adhil's background and engineering focus.",
  "Which projects showcase RAG and multi-agent AI systems?",
  "Tell me about AskDB's architecture and measurable results.",
  "What experience did Adhil gain at Pentagon Space?",
  "What research papers or conferences has Adhil presented at?",
  "Summarize Adhil's education, CGPA, and resume highlights.",
];

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm Ask Adhil — an AI assistant grounded in Adhil's verified portfolio, GitHub projects, internships, research, and resume. Ask me anything about his work, architecture decisions, or tech stack.",
};

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const INLINE_TOKEN_REGEX =
  /(\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*|\/projects\/[a-z0-9-]+|\/work(?:\?[^\s.,);]+)?)/gi;

function renderInlineMarkdown(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(INLINE_TOKEN_REGEX);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (!part) return null;

    // Markdown link: [label](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)$/i);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith("/")) {
        return (
          <Link
            key={key}
            href={href}
            className="font-medium text-[var(--accent-sage)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--accent-sage)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
        >
          {label}
        </a>
      );
    }

    // Bold: **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-[var(--text-primary)]">
          {renderInlineMarkdown(part.slice(2, -2), `${key}-b`)}
        </strong>
      );
    }

    // Inline code: `text`
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={key}
          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--text-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic: *text*
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={key} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Bare internal portfolio routes: /projects/slug or /work
    if (/^\/(?:projects\/[a-z0-9-]+|work(?:\?[^\s.,);]+)?)$/i.test(part)) {
      return (
        <Link
          key={key}
          href={part}
          className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-sage)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          {part}
        </Link>
      );
    }

    // Clean any stray unmatched ** markers during mid-stream tokens
    return part.replace(/\*\*/g, "");
  });
}

function FormattedAssistantMessage({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Headings (#, ##, ###)
    const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      blocks.push(
        <h4
          key={`h-${i}`}
          className="pt-1 text-sm font-semibold text-[var(--text-primary)]"
        >
          {renderInlineMarkdown(headingMatch[1], `hi-${i}`)}
        </h4>
      );
      i += 1;
      continue;
    }

    // Unordered list items (*, -, •) preserving indentation level
    if (/^\s*[-*•]\s+/.test(rawLine)) {
      const items: { indent: number; text: string; lineIdx: number }[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        const match = lines[i].match(/^(\s*)[-*•]\s+(.*)$/);
        if (match) {
          items.push({
            indent: match[1].length >= 2 ? 1 : 0,
            text: match[2].trim(),
            lineIdx: i,
          });
        }
        i += 1;
      }

      blocks.push(
        <ul key={`ul-${items[0].lineIdx}`} className="space-y-1.5">
          {items.map((item) => (
            <li
              key={`li-${item.lineIdx}`}
              className={`flex items-start gap-2 leading-relaxed ${
                item.indent > 0 ? "pl-4 text-[13px]" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-2 shrink-0 rounded-full ${
                  item.indent > 0
                    ? "h-1 w-1 border border-[var(--accent-sage)]"
                    : "h-1.5 w-1.5 bg-[var(--accent-sage)]"
                }`}
              />
              <span className="min-w-0 flex-1">
                {renderInlineMarkdown(item.text, `li-in-${item.lineIdx}`)}
              </span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list items (1. ...)
    if (/^\s*\d+\.\s+/.test(rawLine)) {
      const items: { num: string; text: string; lineIdx: number }[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const match = lines[i].match(/^\s*(\d+)\.\s+(.*)$/);
        if (match) {
          items.push({
            num: match[1],
            text: match[2].trim(),
            lineIdx: i,
          });
        }
        i += 1;
      }

      blocks.push(
        <ol key={`ol-${items[0].lineIdx}`} className="space-y-1.5">
          {items.map((item) => (
            <li
              key={`oli-${item.lineIdx}`}
              className="flex items-start gap-2 leading-relaxed"
            >
              <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold text-[var(--accent-sage)]">
                {item.num}.
              </span>
              <span className="min-w-0 flex-1">
                {renderInlineMarkdown(item.text, `oli-in-${item.lineIdx}`)}
              </span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (gather consecutive plain lines)
    const paraLines: string[] = [];
    const startIdx = i;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^\s*[-*•]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^#{1,4}\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p key={`p-${startIdx}`} className="leading-relaxed">
        {renderInlineMarkdown(paraLines.join(" "), `pi-${startIdx}`)}
      </p>
    );
  }

  return <div className="space-y-2.5">{blocks}</div>;
}

export function AskAdhil() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    INITIAL_ASSISTANT_MESSAGE,
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    unconfigured?: boolean;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setErrorState(null);
    const userMsg: ChatMessage = {
      id: makeId("user"),
      role: "user",
      content: trimmed,
    };

    const assistantId = makeId("assistant");
    const conversationForApi = [
      ...messages.filter((m) => m.id !== "welcome"),
      userMsg,
    ].map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setInput("");
    setIsStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationForApi }),
      });

      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          configured?: boolean;
        } | null;

        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        setErrorState({
          message:
            data?.error ||
            "Could not reach the AI assistant right now. Please try again.",
          unconfigured: data?.configured === false,
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let hasContent = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (!chunk) continue;
        hasContent = true;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: m.content + chunk } : m
          )
        );
      }

      if (!hasContent) {
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        setErrorState({
          message: "No response text was returned by the model. Please try again.",
        });
      }
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      setErrorState({
        message: "Network error while contacting the AI assistant. Please retry.",
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setErrorState(null);
    setInput("");
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="ask-adhil"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interactive Portfolio Q&A"
          title="Ask Adhil"
          description="Chat with an AI assistant grounded strictly in my real projects, architecture decisions, internships, research, and resume — powered by a secure server-side LLM API."
        />

        <div className="grid items-start gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          {/* Left: Prompt Suggestions & Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-4"
          >
            <div className="emerald-card rounded-3xl p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
                <Sparkles className="h-4 w-4" />
                Suggested Questions
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendMessage(question)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-3.5 py-2.5 text-left text-xs leading-relaxed text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/65 disabled:cursor-not-allowed disabled:opacity-55 sm:text-sm"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="emerald-card rounded-2xl p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-sage)]">
                Grounded &amp; Secure
              </p>
              <p className="mt-1.5">
                API credentials stay strictly on the server (`/api/chat`). Responses
                are streamed live and grounded in centralized portfolio data.
              </p>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-muted)]">
                <Mic className="h-3 w-3" />
                Voice interaction planned as an optional future enhancement.
              </p>
            </div>
          </motion.div>

          {/* Right: Chat Interface */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-surface flex h-[560px] flex-col overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent-mint)]">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Ask Adhil Assistant
                  </h3>
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
                    {isStreaming ? "Streaming response..." : "Grounded in portfolio data"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                disabled={isStreaming || messages.length <= 1}
                aria-label="Reset conversation"
                title="Clear chat history"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>

            {/* Message History */}
            <div
              ref={scrollContainerRef}
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  const isPendingEmpty = !isUser && !msg.content && isStreaming;

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-start gap-3 ${
                        isUser ? "flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                          isUser
                            ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-mint)]"
                        }`}
                      >
                        {isUser ? (
                          <User className="h-4 w-4" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </span>

                      <div
                        className={`group relative max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          isUser
                            ? "border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 text-[var(--text-primary)]"
                            : "border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/65 text-[var(--text-primary)]"
                        }`}
                      >
                        {isPendingEmpty ? (
                          <div className="flex items-center gap-1.5 py-1" aria-label="Thinking">
                            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--accent-sage)] [animation-delay:-0.2s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--accent-sage)] [animation-delay:-0.1s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--accent-sage)]" />
                          </div>
                        ) : isUser ? (
                          <div className="whitespace-pre-wrap break-words">
                            {msg.content}
                          </div>
                        ) : (
                          <div className="break-words">
                            <FormattedAssistantMessage content={msg.content} />
                          </div>
                        )}

                        {!isUser && msg.content && msg.id !== "welcome" && (
                          <button
                            type="button"
                            onClick={() => void handleCopy(msg.id, msg.content)}
                            aria-label="Copy assistant response"
                            className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="h-3 w-3" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Error / Unconfigured Notice */}
              {errorState && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-deepest)]/85 p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                    <div className="space-y-2">
                      <p className="text-[var(--text-primary)] font-medium">
                        {errorState.message}
                      </p>
                      {errorState.unconfigured && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          <Link
                            href="/work"
                            className="btn-secondary rounded-lg px-3 py-1.5 text-[11px] font-semibold"
                          >
                            Browse Work
                          </Link>
                          <a
                            href={`mailto:${PERSONAL_INFO.contact.email}`}
                            className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold"
                          >
                            <Mail className="h-3 w-3" />
                            Email Adhil
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-[var(--border-subtle)] bg-[var(--bg-deepest)]/40 p-4"
            >
              <div className="flex items-end gap-2.5">
                <label htmlFor="ask-adhil-input" className="sr-only">
                  Ask a question about Adhil
                </label>
                <textarea
                  ref={textareaRef}
                  id="ask-adhil-input"
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={1200}
                  placeholder="Ask about projects, RAG architecture, skills, or experience..."
                  disabled={isStreaming}
                  className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/80 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isStreaming || !input.trim()}
                  aria-label="Send question"
                  className="btn-primary inline-flex h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
              <p className="mt-2 font-mono text-[10px] text-[var(--text-muted)]">
                Press Enter to send · Shift+Enter for newline
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
