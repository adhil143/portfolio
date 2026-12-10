"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.setProperty("--mx", `${event.clientX}px`);
      spotlightRef.current.style.setProperty("--my", `${event.clientY}px`);
      spotlightRef.current.style.opacity = "1";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(36, Math.max(18, Math.floor(width / 48)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22 - 0.05,
      radius: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.32 + 0.08,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const dotRgb = theme === "light" ? "35, 83, 71" : "218, 241, 222";

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${p.alpha})`;
        ctx.fill();
      }
      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-right radial emerald ambient glow */}
      <div
        className="absolute -top-[22%] right-[-12%] h-[680px] w-[680px] rounded-full opacity-55 blur-[130px]"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle, rgba(35,83,71,0.58) 0%, rgba(22,56,50,0.22) 48%, transparent 75%)"
              : "radial-gradient(circle, rgba(142,182,155,0.45) 0%, rgba(35,83,71,0.12) 50%, transparent 75%)",
        }}
      />

      {/* Mid-left organic forest/mint reflection */}
      <div
        className="absolute top-[36%] -left-[16%] h-[560px] w-[560px] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle, rgba(142,182,155,0.2) 0%, rgba(22,56,50,0.28) 52%, transparent 78%)"
              : "radial-gradient(circle, rgba(35,83,71,0.14) 0%, rgba(142,182,155,0.22) 55%, transparent 78%)",
        }}
      />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #8EB69B 1px, transparent 1px), linear-gradient(to bottom, #8EB69B 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 20%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 20%, black 35%, transparent 100%)",
        }}
      />

      {/* Subtle cursor spotlight */}
      {!prefersReducedMotion && (
        <div
          ref={spotlightRef}
          className="fixed inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background:
              theme === "dark"
                ? "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(142,182,155,0.08), transparent 65%)"
                : "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(35,83,71,0.08), transparent 65%)",
          }}
        />
      )}

      {/* Subtle animated green particle drift */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}

