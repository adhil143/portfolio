"use client";

import React from "react";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import {
  Bot,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { ArchitectureLayer } from "@/data/architectures";

export interface ArchitectureNodeData extends Record<string, unknown> {
  label: string;
  subtitle: string;
  layer: ArchitectureLayer;
  isSelected: boolean;
  isConnected: boolean;
  isDimmed: boolean;
}

export type CustomArchitectureNode = Node<ArchitectureNodeData, "architecture">;

const LAYER_ICONS: Record<
  ArchitectureLayer,
  React.ComponentType<{ className?: string }>
> = {
  Client: Globe,
  API: Server,
  Orchestrator: Layers,
  Agent: Bot,
  LLM: Sparkles,
  Data: Database,
  Safety: ShieldCheck,
  Tool: Wrench,
  External: Cpu,
};

export function ArchitectureNode({ data }: NodeProps<CustomArchitectureNode>) {
  const Icon = LAYER_ICONS[data.layer] || Layers;

  return (
    <div
      className={`group relative w-[204px] rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 ${
        data.isSelected
          ? "border-[#DAF1DE] bg-[#235347] shadow-[0_0_28px_-4px_rgba(218,241,222,0.42)] scale-[1.03]"
          : data.isConnected
            ? "border-[#8EB69B] bg-[#163832] shadow-[0_12px_28px_-14px_rgba(35,83,71,0.9)]"
            : "border-[#8EB69B]/30 bg-[#0B2B26]/95 hover:border-[#8EB69B]/75 hover:bg-[#163832]"
      } ${data.isDimmed ? "opacity-40" : "opacity-100"}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border !border-[#051F20] !bg-[#8EB69B]"
      />

      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
            data.isSelected
              ? "border-[#DAF1DE]/45 bg-[#051F20]/40 text-[#DAF1DE]"
              : "border-[#8EB69B]/25 bg-[#051F20]/70 text-[#8EB69B]"
          }`}
        >
          <Icon className="h-2.5 w-2.5" />
          {data.layer}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            data.isSelected
              ? "bg-[#DAF1DE]"
              : data.isConnected
                ? "bg-[#8EB69B]"
                : "bg-[#235347] group-hover:bg-[#8EB69B]"
          }`}
        />
      </div>

      <p className="mt-2 text-[13px] font-semibold leading-snug text-[#DAF1DE]">
        {data.label}
      </p>
      <p className="mt-1 line-clamp-2 font-mono text-[10px] leading-snug text-[#8EB69B]">
        {data.subtitle}
      </p>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border !border-[#051F20] !bg-[#8EB69B]"
      />
    </div>
  );
}
