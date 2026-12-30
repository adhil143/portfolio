"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Layers,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  ARCHITECTURES,
  type ArchitectureNodeSpec,
  type ProjectArchitectureSpec,
} from "@/data/architectures";
import { PROJECTS } from "@/data/portfolio";
import {
  ArchitectureNode,
  type CustomArchitectureNode,
} from "./ArchitectureNode";

const NODE_TYPES = {
  architecture: ArchitectureNode,
};

function ArchitectureCanvasInner({
  spec,
  selectedNodeId,
  onSelectNode,
}: {
  spec: ProjectArchitectureSpec;
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}) {
  const { fitView } = useReactFlow();
  const prefersReducedMotion = useReducedMotion();

  const connectedNodeIds = useMemo(() => {
    if (!selectedNodeId) return new Set<string>();
    const set = new Set<string>([selectedNodeId]);
    for (const edge of spec.edges) {
      if (edge.source === selectedNodeId) set.add(edge.target);
      if (edge.target === selectedNodeId) set.add(edge.source);
    }
    return set;
  }, [selectedNodeId, spec.edges]);

  const nodes = useMemo<CustomArchitectureNode[]>(() => {
    return spec.nodes.map((node) => {
      const isSelected = node.id === selectedNodeId;
      const isConnected =
        Boolean(selectedNodeId) &&
        !isSelected &&
        connectedNodeIds.has(node.id);
      const isDimmed =
        Boolean(selectedNodeId) && !connectedNodeIds.has(node.id);

      return {
        id: node.id,
        type: "architecture",
        position: node.position,
        draggable: false,
        selectable: true,
        data: {
          label: node.label,
          subtitle: node.subtitle,
          layer: node.layer,
          isSelected,
          isConnected,
          isDimmed,
        },
      };
    });
  }, [spec.nodes, selectedNodeId, connectedNodeIds]);

  const edges = useMemo<Edge[]>(() => {
    return spec.edges.map((edge) => {
      const isHighlighted =
        Boolean(selectedNodeId) &&
        (edge.source === selectedNodeId || edge.target === selectedNodeId);
      const isDimmed = Boolean(selectedNodeId) && !isHighlighted;
      const stroke = isHighlighted ? "#DAF1DE" : "#8EB69B";

      return {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: "smoothstep",
        animated: !prefersReducedMotion && (isHighlighted || !selectedNodeId),
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: stroke,
          width: 15,
          height: 15,
        },
        style: {
          stroke,
          strokeWidth: isHighlighted ? 2.2 : 1.35,
          strokeDasharray: edge.conditional ? "6 4" : undefined,
          opacity: isDimmed ? 0.16 : isHighlighted ? 1 : 0.62,
          transition: "opacity 200ms ease, stroke 200ms ease",
        },
        labelStyle: {
          fill: isHighlighted ? "#DAF1DE" : "#8EB69B",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: 10,
          fontWeight: isHighlighted ? 600 : 400,
        },
        labelBgStyle: {
          fill: "#051F20",
          fillOpacity: isDimmed ? 0.35 : 0.92,
          stroke: isHighlighted ? "#8EB69B" : "#235347",
          strokeWidth: 0.8,
        },
        labelBgPadding: [5, 3],
        labelBgBorderRadius: 6,
      };
    });
  }, [spec.edges, selectedNodeId, prefersReducedMotion]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fitView({
        padding: 0.2,
        duration: prefersReducedMotion ? 0 : 320,
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [spec.projectSlug, fitView, prefersReducedMotion]);

  const handleResetView = useCallback(() => {
    void fitView({
      padding: 0.2,
      duration: prefersReducedMotion ? 0 : 300,
    });
  }, [fitView, prefersReducedMotion]);

  return (
    <div className="relative h-[430px] w-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[#051F20] shadow-[0_24px_60px_-24px_rgba(5,31,32,0.9)] sm:h-[520px]">
      {/* Top toolbar overlay */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-3 rounded-xl border border-[#8EB69B]/25 bg-[#0B2B26]/90 px-3 py-1.5 font-mono text-[10px] text-[#8EB69B] backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-[2px] w-4 bg-[#8EB69B]" />
            Direct Flow
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-0 w-4 border-t-2 border-dashed border-[#8EB69B]" />
            Conditional / Guarded
          </span>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset diagram view"
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-[#8EB69B]/30 bg-[#0B2B26]/90 px-3 py-1.5 font-mono text-[10px] font-medium text-[#DAF1DE] backdrop-blur-md transition-colors hover:border-[#DAF1DE]/60 hover:bg-[#163832]"
        >
          <Maximize2 className="h-3 w-3 text-[#8EB69B]" />
          Reset View
        </button>
      </div>

      <ReactFlow
        className="architecture-flow"
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        onNodeClick={(_, node) => onSelectNode(node.id)}
        onPaneClick={() => onSelectNode(null)}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.35}
        maxZoom={1.75}
        nodesConnectable={false}
        nodesDraggable={false}
        elementsSelectable
        proOptions={{ hideAttribution: false }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1.2}
          color="rgba(142, 182, 155, 0.2)"
        />
        <Controls showInteractive={false} position="bottom-right" />
      </ReactFlow>
    </div>
  );
}

export function ArchitectureExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");

  const initialSpec =
    ARCHITECTURES.find((item) => item.projectSlug === projectParam) ??
    ARCHITECTURES[0];

  const [activeSlug, setActiveSlug] = useState(initialSpec.projectSlug);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(
    initialSpec.defaultNodeId
  );

  const activeSpec = useMemo(
    () =>
      ARCHITECTURES.find((item) => item.projectSlug === activeSlug) ??
      ARCHITECTURES[0],
    [activeSlug]
  );

  const portfolioProject = useMemo(
    () => PROJECTS.find((p) => p.slug === activeSpec.projectSlug),
    [activeSpec.projectSlug]
  );

  const selectedNode: ArchitectureNodeSpec | null = useMemo(() => {
    if (!selectedNodeId) return null;
    return activeSpec.nodes.find((n) => n.id === selectedNodeId) ?? null;
  }, [activeSpec.nodes, selectedNodeId]);

  const handleProjectSwitch = (spec: ProjectArchitectureSpec) => {
    setActiveSlug(spec.projectSlug);
    setSelectedNodeId(spec.defaultNodeId);
    router.replace(`/architecture?project=${encodeURIComponent(spec.projectSlug)}`, {
      scroll: false,
    });
  };

  const jumpToNodeByLabel = (label: string) => {
    const target = activeSpec.nodes.find(
      (n) =>
        n.label.toLowerCase() === label.toLowerCase() ||
        n.label.toLowerCase().includes(label.toLowerCase()) ||
        label.toLowerCase().includes(n.label.toLowerCase())
    );
    if (target) {
      setSelectedNodeId(target.id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Interactive Project Selector */}
      <div
        role="tablist"
        aria-label="Select project architecture"
        className="flex flex-wrap gap-2.5"
      >
        {ARCHITECTURES.map((spec) => {
          const isActive = spec.projectSlug === activeSpec.projectSlug;
          return (
            <button
              key={spec.projectSlug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleProjectSwitch(spec)}
              className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-sm"
                  : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Layers className="h-4 w-4" />
              {spec.shortLabel}
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  isActive
                    ? "bg-[#051F20]/20 text-[var(--btn-primary-text)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 text-[var(--text-muted)]"
                }`}
              >
                {spec.nodes.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Project Summary Strip */}
      <div className="emerald-card flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-sage)]">
            Verified Source-Code Architecture · {activeSpec.nodes.length} Components ·{" "}
            {activeSpec.edges.length} Data Flows
          </p>
          <h2 className="mt-1.5 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            {portfolioProject?.title ?? activeSpec.shortLabel}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeSpec.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeSpec.repoUrl && (
            <a
              href={activeSpec.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Source Repo
            </a>
          )}
          {activeSpec.liveUrl && (
            <a
              href={activeSpec.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          <Link
            href={`/projects/${activeSpec.projectSlug}`}
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Main Split Workspace: Canvas + Node Inspector */}
      <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_0.95fr]">
        <div className="space-y-3">
          <ReactFlowProvider>
            <ArchitectureCanvasInner
              spec={activeSpec}
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          </ReactFlowProvider>

          {/* Accessible Quick Node Pills (great for mobile & keyboard users) */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Inspect:
            </span>
            {activeSpec.nodes.map((node) => {
              const active = node.id === selectedNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-text)]"
                      : "border-[var(--border-subtle)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Component Information Panel */}
        <aside
          aria-live="polite"
          aria-label="Selected component details"
          className="glass-surface rounded-3xl p-6 lg:sticky lg:top-24"
        >
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={`${activeSpec.projectSlug}-${selectedNode.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)]">
                      {selectedNode.layer} Layer
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(null)}
                      className="font-mono text-[10px] text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                    >
                      Show full flow
                    </button>
                  </div>
                  <h3 className="mt-2.5 text-xl font-semibold text-[var(--text-primary)]">
                    {selectedNode.label}
                  </h3>
                  <p className="mt-1 flex items-start gap-1.5 font-mono text-[11px] text-[var(--accent-sage)]">
                    <FileCode2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span className="break-words">{selectedNode.sourcePath}</span>
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Responsibility
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {selectedNode.responsibility}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 p-3.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                      Input
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {selectedNode.input}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 p-3.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-sage)]">
                      Output
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {selectedNode.output}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Technologies Used
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedNode.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    <ArrowLeftRight className="h-3 w-3 text-[var(--accent-sage)]" />
                    Communicates With
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedNode.communicatesWith.map((target) => (
                      <button
                        key={target}
                        type="button"
                        onClick={() => jumpToNodeByLabel(target)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/55 px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        {target}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 py-8 text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-sage)]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Select any component node
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    Click a node in the diagram (or the quick buttons below the
                    canvas) to inspect its responsibility, inputs, outputs,
                    source files, and connected flows.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      {/* Technology Stack & Architecture Explanation */}
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <section className="emerald-card rounded-3xl p-6 sm:p-7">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
            Verified Technology Stack
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {activeSpec.stackHighlights.map((tech) => (
              <Link
                key={tech}
                href={`/work?tech=${encodeURIComponent(tech.split(" (")[0])}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deepest)]/60 px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]/70"
              >
                {tech}
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[var(--text-muted)]">
            Every node and flow on this page was mapped directly from the project&apos;s
            actual repository modules and API routes — zero fabricated services or
            placeholder blocks.
          </p>
        </section>

        <section className="emerald-card rounded-3xl p-6 sm:p-7">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-sage)]">
            Architecture Explanation
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
            {activeSpec.explanation}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
            {activeSpec.designNotes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
