"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Download,
  Menu,
  Moon,
  Sun,
  TerminalSquare,
  X,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { useTerminal } from "./TerminalProvider";
import { MagneticWrapper } from "./MagneticButton";

interface NavItem {
  id: string;
  label: string;
  href: string;
  isRoute?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Home", href: "/#hero" },
  { id: "about", label: "About", href: "/#about" },
  { id: "work", label: "Work", href: "/work", isRoute: true },
  { id: "architecture", label: "Architecture", href: "/architecture", isRoute: true },
  { id: "lab", label: "Lab", href: "/lab", isRoute: true },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "research", label: "Research", href: "/#research" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { toggleTerminal } = useTerminal();
  const [sectionId, setSectionId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isArchitectureRoute = pathname === "/architecture";
  const isLabRoute = pathname === "/lab";
  const isWorkRoute =
    pathname === "/work" || pathname.startsWith("/projects/");

  const activeId = isArchitectureRoute
    ? "architecture"
    : isLabRoute
      ? "lab"
      : isWorkRoute
        ? "work"
        : sectionId;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = [
      "hero",
      "about",
      "skills",
      "projects",
      "ask-adhil",
      "experience",
      "research",
      "contact",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const hit = visible[0].target.id;
          setSectionId(hit === "projects" ? "work" : hit);
        }
      },
      { rootMargin: "-32% 0px -48% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled || isWorkRoute || isArchitectureRoute || isLabRoute
            ? "glass-surface shadow-[0_14px_40px_-15px_rgba(5,31,32,0.55)]"
            : "border border-transparent bg-transparent"
        }`}
      >
        <Link
          href="/#hero"
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sage)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] font-mono text-sm font-bold text-[var(--text-primary)] transition-transform group-hover:scale-105">
            A
          </span>
          <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            Adhil<span className="text-[var(--text-secondary)]">.dev</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-xl px-2 py-1.5 text-xs font-medium transition-colors xl:px-2.5 ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/recruiter"
            className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/65 px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] sm:inline-flex"
          >
            <Briefcase className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
            <span className="hidden xl:inline">Recruiter Mode</span>
            <span className="xl:hidden">Recruiter</span>
          </Link>

          <button
            type="button"
            onClick={toggleTerminal}
            aria-label="Toggle Terminal Mode (Ctrl + `)"
            title="Terminal Mode (Ctrl + `)"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-card-hover)] sm:flex"
          >
            <TerminalSquare className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light mint" : "dark emerald"} theme`}
            title={`Switch to ${theme === "dark" ? "Light Mint" : "Dark Emerald"} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-card-hover)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <MagneticWrapper className="hidden sm:inline-block" strength={0.18}>
            <a
              href={PERSONAL_INFO.contact.resumePath}
              download="Adhil_Resume.pdf"
              className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-surface mx-auto mt-2 max-w-6xl rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={activeId === item.id ? "page" : undefined}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-[var(--surface-card-hover)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleTerminal();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2.5 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <TerminalSquare className="h-4 w-4 text-[var(--accent-sage)]" />
                Terminal Mode
              </button>
              <Link
                href="/recruiter"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/55 px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
              >
                <Briefcase className="h-4 w-4 text-[var(--accent-sage)]" />
                Recruiter Mode
              </Link>
              <a
                href={PERSONAL_INFO.contact.resumePath}
                download="Adhil_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
