"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const alreadyShown = window.sessionStorage.getItem("adhil-loader-seen");
    if (alreadyShown) return;

    let hideTimer = 0;
    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
        window.sessionStorage.setItem("adhil-loader-seen", "1");
      }, 850);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#051F20] text-[#DAF1DE]"
          aria-label="Loading Adhil portfolio"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8EB69B]/40 bg-[#0B2B26] shadow-[0_0_40px_-8px_rgba(142,182,155,0.35)]">
              <span className="font-mono text-2xl font-bold tracking-tight text-[#DAF1DE]">
                A
              </span>
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#8EB69B] animate-pulse" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#8EB69B]">
                Initializing Workspace
              </p>
              <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#163832]">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 0.72, ease: "easeInOut" }}
                  className="h-full w-full bg-gradient-to-r from-[#235347] via-[#8EB69B] to-[#DAF1DE]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
