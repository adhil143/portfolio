"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Cpu, Layers } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  priority?: boolean;
}

export function ProjectVisual({
  project,
  className = "h-52",
  priority = false,
}: ProjectVisualProps) {
  const primaryShot = project.screenshots[0];

  if (primaryShot) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#051F20] ${className}`}
      >
        <Image
          src={primaryShot.src}
          alt={primaryShot.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#051F20]/80 via-transparent to-transparent"
        />
        <span className="absolute right-3 bottom-3 rounded-lg border border-[#8EB69B]/30 bg-[#051F20]/85 px-2.5 py-1 font-mono text-[10px] text-[#DAF1DE] backdrop-blur-md">
          {project.screenshots.length > 1
            ? `${project.screenshots.length} Screenshots`
            : "Verified Preview"}
        </span>
      </div>
    );
  }

  // Interactive Architecture Blueprint for projects without public screenshots
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#051F20] p-4 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #235347 0%, transparent 55%), linear-gradient(to right, rgba(142,182,155,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(142,182,155,0.22) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px, 24px 24px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#8EB69B]/30 bg-[#0B2B26] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8EB69B]">
          <Cpu className="h-3 w-3" />
          System Architecture
        </span>
        <Layers className="h-4 w-4 text-[#8EB69B]/70" />
      </div>

      <div className="relative z-10 my-auto grid grid-cols-2 gap-2 pt-2">
        {project.architectureNodes.map((node, index) => (
          <div
            key={node.label}
            className="rounded-xl border border-[#8EB69B]/22 bg-[#0B2B26]/90 p-2.5 transition-colors group-hover:border-[#8EB69B]/45"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] font-semibold text-[#DAF1DE]">
                0{index + 1}. {node.label}
              </span>
              {index < project.architectureNodes.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-[#8EB69B]/60" />
              )}
            </div>
            <p className="mt-1 line-clamp-1 text-[10px] text-[#8EB69B]/85">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

