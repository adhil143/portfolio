import { PROJECTS } from "./portfolio";

export type LabCategoryId =
  | "all"
  | "ai-experiments"
  | "mini-applications"
  | "interactive-demos"
  | "research-exploration"
  | "upcoming-experiments";

export type LabStatus = "LIVE" | "EXPERIMENTAL" | "COMING SOON";

export interface LabCategoryMeta {
  id: Exclude<LabCategoryId, "all">;
  label: string;
  description: string;
}

export interface LabExperiment {
  id: string;
  title: string;
  summary: string;
  category: Exclude<LabCategoryId, "all">;
  status: LabStatus;
  /** Optional link back to canonical PROJECTS entry to avoid duplicating URLs */
  linkedProjectSlug?: string;
  /** Lab-specific angle: what hypothesis or technical detail this explores */
  technicalFocus: string;
  /** Concrete action or workflow visitors can explore */
  whatToExplore?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Internal route for live portfolio experiences */
  internalRoute?: string;
  /** Special action key handled client-side (e.g., launching Terminal Mode) */
  action?: "open-terminal";
  /** Optional verified screenshot/preview path under /public */
  previewImage?: string;
  previewAlt?: string;
}

export const LAB_CATEGORIES: LabCategoryMeta[] = [
  {
    id: "ai-experiments",
    label: "AI Experiments",
    description:
      "Multi-agent workflows, local LLM memory pipelines, and automation prototypes.",
  },
  {
    id: "mini-applications",
    label: "Mini Applications",
    description:
      "Compact software tools exploring practical engineering patterns and APIs.",
  },
  {
    id: "interactive-demos",
    label: "Interactive Demos",
    description:
      "Live, working experiences you can open and try right now.",
  },
  {
    id: "research-exploration",
    label: "Research & Exploration",
    description:
      "Applied research prototypes across 3D vision, explainable ML, IoT, and cryptography.",
  },
  {
    id: "upcoming-experiments",
    label: "Upcoming Experiments",
    description:
      "Planned engineering explorations not yet implemented.",
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  // Interactive Demos (LIVE)
  {
    id: "ultron-live-demo",
    title: "ULTRON Voice AI PWA",
    summary:
      "Live deployed Progressive Web App pairing browser speech recognition with Gemini 2.5 Flash structured JSON, ElevenLabs streaming TTS, and OAuth-scoped Google integrations.",
    category: "interactive-demos",
    status: "LIVE",
    linkedProjectSlug: "ultron",
    technicalFocus:
      "Low-latency voice loop combining MediaSource MP3 streaming, real-time AudioContext reactivity, and server-side encrypted OAuth cookies.",
    whatToExplore:
      "Open the deployed PWA, test voice/text commands, or inspect its verified architecture diagram.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Gemini API",
      "ElevenLabs",
      "Web Speech API",
    ],
    internalRoute: "/architecture?project=ultron",
  },
  {
    id: "architecture-explorer-demo",
    title: "Interactive Architecture Explorer",
    summary:
      "Source-code-grounded interactive diagram explorer built with React Flow for DevCrew AI, TutorTalk, AskDB, and ULTRON.",
    category: "interactive-demos",
    status: "LIVE",
    technicalFocus:
      "Maps real modules, conditional routers, safety guards, and storage layers into a zoomable/pannable node graph with directional edge highlighting.",
    whatToExplore:
      "Switch between projects, zoom/pan the graph, and click nodes to inspect exact source paths, inputs, and outputs.",
    technologies: ["Next.js", "TypeScript", "React Flow", "Tailwind CSS"],
    internalRoute: "/architecture",
  },
  {
    id: "ask-adhil-demo",
    title: "Ask Adhil — Grounded Portfolio AI",
    summary:
      "Live server-side streaming AI assistant answering questions strictly from verified portfolio, project, internship, and research data.",
    category: "interactive-demos",
    status: "LIVE",
    technicalFocus:
      "Server-side SSE streaming via Gemini 2.5 Flash with strict grounding rules, safe Markdown rendering, and zero client-exposed API keys.",
    whatToExplore:
      "Try suggested prompts about AskDB, Pentagon Space, research papers, or your target engineering topics.",
    technologies: ["Next.js", "Gemini API", "Streaming SSE", "TypeScript"],
    internalRoute: "/#ask-adhil",
  },
  {
    id: "terminal-mode-demo",
    title: "Interactive Terminal Mode",
    summary:
      "Browser-based Emerald Forest command shell offering instant keyboard navigation across projects, skills, experience, Architecture Explorer, and Recruiter Mode.",
    category: "interactive-demos",
    status: "LIVE",
    technicalFocus:
      "Strictly allowlisted command parser with zero eval/OS execution, Arrow Up/Down history, Tab autocomplete, and global Ctrl + ` shortcut.",
    whatToExplore:
      "Click Launch Terminal (or press Ctrl + `) and run 'help', 'projects', 'skills', 'architecture', or 'recruiter'.",
    technologies: ["React", "TypeScript", "Framer Motion"],
    action: "open-terminal",
  },

  // AI Experiments (EXPERIMENTAL)
  {
    id: "devcrew-langgraph-lab",
    title: "DevCrew AI — Guarded Agent Graph",
    summary:
      "FastAPI + LangGraph StateGraph coordinating Planner, Architect, Developer, and Reviewer agents with AST checks and approval-gated disk writes.",
    category: "ai-experiments",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "devcrew-ai",
    technicalFocus:
      "Tests how typed Pydantic state handoffs, Tenacity backoff retries, static_check.py AST scans, and SafeWorkspaceManager diff previews reduce unverified code generation.",
    whatToExplore:
      "Inspect the conditional routing graph in Architecture Explorer or browse the repository modules.",
    technologies: ["Python", "FastAPI", "LangGraph", "Gemini API", "SQLite"],
    internalRoute: "/architecture?project=devcrew-ai",
  },
  {
    id: "ai-event-assistant-lab",
    title: "AI Event Assistant — Local RAG Memory",
    summary:
      "Privacy-first reminder automation using local Ollama (Llama 3), ChromaDB vector memory, daily Python scheduling, and Telegram Bot API alerts.",
    category: "ai-experiments",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "ai-event-assistant",
    technicalFocus:
      "Explores running compact open-weights local LLMs with small personal RAG memory indexes to personalize alerts without cloud API costs.",
    whatToExplore:
      "Inspect the ChromaDB retrieval and scheduled Telegram notification pipeline on GitHub.",
    technologies: ["Python", "Ollama", "ChromaDB", "RAG", "Telegram Bot API"],
  },
  {
    id: "askdb-lcel-lab",
    title: "AskDB — Local NL-to-SQL & HITL Guard",
    summary:
      "Local RAG-to-SQL experiment combining ChromaDB schema retrieval (nomic-embed-text), ChatOllama (llama3, temp=0), and human-in-the-loop SQL write gating.",
    category: "ai-experiments",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "askdb",
    technicalFocus:
      "Demonstrates deterministic SQL synthesis, schema-pruning token savings (40% reduction), and mandatory CONFIRM gating before mutating statements.",
    whatToExplore:
      "Open the verified AskDB graph in Architecture Explorer or read the full case study.",
    technologies: ["LangChain", "ChromaDB", "Ollama", "FastAPI", "SQLAlchemy"],
    internalRoute: "/architecture?project=askdb",
    previewImage: "/images/projects/askdb-query.png",
    previewAlt: "AskDB generated SQL query output interface",
  },

  // Mini Applications (EXPERIMENTAL)
  {
    id: "focusflow-lab",
    title: "FocusFlow — Rule-Based Focus Analytics",
    summary:
      "Pomodoro timer, Kanban task board, distraction logging, and Recharts insights paired with deterministic zero-API-key scheduling heuristics.",
    category: "mini-applications",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "focusflow",
    technicalFocus:
      "Tests how far transparent rule-based recommendations (focus length, distraction remedies, priority ordering) can go without relying on paid LLM APIs.",
    whatToExplore:
      "Check the FastAPI + SQLite backend and Recharts analytics view in the repository.",
    technologies: ["React", "Recharts", "Python", "FastAPI", "SQLite"],
  },
  {
    id: "skycast-lab",
    title: "SkyCast Weather Dashboard",
    summary:
      "Glassmorphic weather app with OpenWeatherMap integration, Leaflet street/satellite map selection, Chart.js 5-day trends, and offline Demo Mode fallback.",
    category: "mini-applications",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "skycast-weather-app",
    technicalFocus:
      "Focuses on graceful degradation—keeping coordinate-based map interactions and trend charts testable even when an API key isn't provided.",
    technologies: ["JavaScript", "HTML", "CSS", "REST APIs"],
  },
  {
    id: "face-recgn-lab",
    title: "Face Recognition Attendance",
    summary:
      "Real-time Python + OpenCV webcam prototype matching live frames against pre-encoded facial embeddings, demoed live to department faculty.",
    category: "mini-applications",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "face-recognition-attendance",
    technicalFocus:
      "Explores embedding-based identity matching with NumPy vector distances so new faces can be added without retraining a classifier.",
    technologies: ["Python", "OpenCV", "NumPy", "Machine Learning"],
  },

  // Research & Exploration (EXPERIMENTAL)
  {
    id: "foresight-3d-lab",
    title: "ForenSight 3D — Photogrammetry & YOLOv8",
    summary:
      "Digital forensics exploration combining OpenCV preprocessing (CLAHE, Watershed), YOLOv8 detection, Open3D mesh reconstruction, and Three.js visualization.",
    category: "research-exploration",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "foresight-3d",
    technicalFocus:
      "Inspired by IEEE NGISE 2025; investigates projecting 2D evidence detections into navigable 3D point clouds inside a Dockerized Streamlit app.",
    technologies: ["Python", "YOLOv8", "OpenCV", "Open3D", "Three.js", "Docker"],
  },
  {
    id: "pq-zkvote-lab",
    title: "PQ-ZKVote — Zero-Knowledge Voting",
    summary:
      "Research-oriented protocol combining Groth16 zk-SNARK eligibility proofs, Ethereum Solidity verification, and post-quantum cryptographic considerations.",
    category: "research-exploration",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "pq-zkvote",
    technicalFocus:
      "Explores balancing anonymous ballot secrecy with publicly verifiable tally integrity on immutable smart contracts.",
    technologies: ["Ethereum", "Solidity", "Groth16", "zk-SNARKs", "Blockchain"],
  },
  {
    id: "cvd-xai-lab",
    title: "CVD Clinical Decision Support (XAI)",
    summary:
      "Explainable cardiovascular risk screening combining ensemble feature selection, XGBoost, Plotly.js SHAP attributions, HL7 FHIR mocks, and RBAC audit logging.",
    category: "research-exploration",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "cardiovascular-disease-prediction",
    technicalFocus:
      "Investigates making tabular clinical ML predictions auditable and interpretable with per-patient feature attributions and rule advisories.",
    technologies: ["Python", "Flask", "XGBoost", "SHAP", "Plotly.js"],
  },
  {
    id: "flood-iot-lab",
    title: "Flood & Landslide IoT-ML (ICDIES-2026)",
    summary:
      "Real-time ESP32 telemetry + Random Forest classifier trained on 5,000+ sensor samples (>90% accuracy), co-authored and presented at ICDIES-2026.",
    category: "research-exploration",
    status: "EXPERIMENTAL",
    linkedProjectSlug: "flood-and-landslide-prediction",
    technicalFocus:
      "Pairs low-cost environmental microcontroller packets with multi-class hazard classification for early-warning monitoring.",
    technologies: ["Python", "Flask", "Random Forest", "ESP32", "IoT"],
  },

  // Upcoming Experiments (COMING SOON)
  {
    id: "ask-adhil-voice-upcoming",
    title: "Ask Adhil Voice Mode",
    summary:
      "Planned optional voice input and spoken response playback extension for the Ask Adhil grounded portfolio assistant.",
    category: "upcoming-experiments",
    status: "COMING SOON",
    technicalFocus:
      "Evaluating browser Web Speech API capture paired with lightweight streaming audio while preserving strict accessibility and reduced-motion controls.",
    technologies: ["Web Speech API", "Next.js", "Gemini API"],
  },
  {
    id: "askdb-eval-harness-upcoming",
    title: "AskDB Evaluation Harness",
    summary:
      "Planned automated benchmark suite to measure schema-retrieval recall, generated SQL validity, and query latency across curated test prompts.",
    category: "upcoming-experiments",
    status: "COMING SOON",
    technicalFocus:
      "Comparing retrieval top-k configurations and prompt revisions systematically instead of relying on manual spot-checks.",
    technologies: ["Python", "ChromaDB", "LangChain", "SQL"],
  },
];

/** Resolves GitHub/live URLs from linked PROJECTS entry when present */
export function resolveExperimentLinks(exp: LabExperiment) {
  const linked = exp.linkedProjectSlug
    ? PROJECTS.find((p) => p.slug === exp.linkedProjectSlug)
    : undefined;

  return {
    githubUrl: exp.githubUrl ?? linked?.githubUrl,
    liveUrl: exp.liveUrl ?? linked?.liveUrl,
    caseStudyRoute: linked ? `/projects/${linked.slug}` : undefined,
  };
}
