"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { TerminalModal } from "./TerminalModal";

interface TerminalContextValue {
  isOpen: boolean;
  openTerminal: () => void;
  closeTerminal: () => void;
  toggleTerminal: () => void;
}

const TerminalContext = createContext<TerminalContextValue>({
  isOpen: false,
  openTerminal: () => {},
  closeTerminal: () => {},
  toggleTerminal: () => {},
});

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  // Allow Ctrl+` to toggle closed from inside the terminal's own prompt input
  if (target.id === "portfolio-terminal-input") return false;
  const tag = target.tagName.toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return true;
  if (target.isContentEditable) return true;
  return false;
}

export function TerminalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openTerminal = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setIsOpen(true);
  }, []);

  const closeTerminal = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => {
      lastFocusedRef.current?.focus();
    }, 30);
  }, []);

  const toggleTerminal = useCallback(() => {
    if (isOpen) {
      closeTerminal();
    } else {
      openTerminal();
    }
  }, [isOpen, openTerminal, closeTerminal]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        closeTerminal();
        return;
      }

      const isBacktick = event.key === "`" || event.code === "Backquote";
      if ((event.ctrlKey || event.metaKey) && isBacktick) {
        if (isTypingTarget(event.target)) return;
        event.preventDefault();
        toggleTerminal();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeTerminal, toggleTerminal]);

  return (
    <TerminalContext.Provider
      value={{ isOpen, openTerminal, closeTerminal, toggleTerminal }}
    >
      {children}
      <TerminalModal open={isOpen} onClose={closeTerminal} />
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  return useContext(TerminalContext);
}
