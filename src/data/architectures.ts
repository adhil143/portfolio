export type ArchitectureLayer =
  | "Client"
  | "API"
  | "Orchestrator"
  | "Agent"
  | "LLM"
  | "Data"
  | "Safety"
  | "Tool"
  | "External";

export interface ArchitectureNodeSpec {
  id: string;
  label: string;
  subtitle: string;
  layer: ArchitectureLayer;
  position: { x: number; y: number };
  sourcePath: string;
  responsibility: string;
  input: string;
  output: string;
  technologies: string[];
  communicatesWith: string[];
}

export interface ArchitectureEdgeSpec {
  id: string;
  source: string;
  target: string;
  label?: string;
  conditional?: boolean;
}

export interface ProjectArchitectureSpec {
  /** Matches slug inside PROJECTS in src/data/portfolio.ts (single source of truth) */
  projectSlug: string;
  shortLabel: string;
  tagline: string;
  repoUrl?: string;
  liveUrl?: string;
  stackHighlights: string[];
  explanation: string;
  designNotes: string[];
  defaultNodeId: string;
  nodes: ArchitectureNodeSpec[];
  edges: ArchitectureEdgeSpec[];
}

export const ARCHITECTURES: ProjectArchitectureSpec[] = [
  {
    projectSlug: "devcrew-ai",
    shortLabel: "DevCrew AI",
    tagline:
      "FastAPI + LangGraph StateGraph orchestrating 4 validated agents with AST checks, sandboxed diffs, and SQLite run history.",
    repoUrl: "https://github.com/adhil143/Devcrew_ai",
    stackHighlights: [
      "FastAPI",
      "LangGraph",
      "Google GenAI",
      "Pydantic",
      "Tenacity",
      "Python AST",
      "SQLite",
    ],
    explanation:
      "DevCrew AI models autonomous software delivery as a strongly typed LangGraph StateGraph (DevCrewState). Requests enter through FastAPI routers and transition conditionally through Planner, Architect, Developer (preview-only), and Reviewer nodes—each validating structured JSON via Pydantic against Google GenAI with Tenacity exponential-backoff retries. Code writes are never automatic: SafeWorkspaceManager produces unified diffs and blocks disk writes unless approved=True is explicitly submitted.",
    designNotes: [
      "Conditional routers (route_after_planner, route_after_architect, route_after_developer) verify Pydantic validity before advancing or detouring to handle_failure_node.",
      "AST-based static_check.py inspects generated Python files for hardcoded secrets, subprocess calls, unsafe YAML/pickle loaders, and weak hashes (md5/sha1).",
      "SafeWorkspaceManager enforces path-traversal, symlink-escape, protected-file, and secret-leak guards before any approved file write.",
      "SQLite workflow_runs table persists plans, architecture JSON, diff previews, review reports, errors, and approval status.",
    ],
    defaultNodeId: "api",
    nodes: [
      {
        id: "api",
        label: "FastAPI Routers",
        subtitle: "/api/ai · /api/agents · /api/workflow",
        layer: "API",
        position: { x: 0, y: 150 },
        sourcePath: "backend/main.py, backend/api/workflow.py, backend/api/agents.py",
        responsibility:
          "Exposes typed REST endpoints for standalone agent calls, full workflow execution (/api/workflow/run), and explicitly approved disk writes (/api/workflow/apply).",
        input: "WorkflowRunRequest (requirement, include_developer, include_reviewer, project_slug) or DeveloperApplyRequest (approved=True).",
        output: "Validated JSON responses (WorkflowRunResponse, DeveloperApplyResponse) with HTTP domain error mapping.",
        technologies: ["FastAPI", "Pydantic", "Uvicorn"],
        communicatesWith: ["LangGraph StateGraph", "Safe Workspace", "SQLite Storage"],
      },
      {
        id: "graph",
        label: "LangGraph StateGraph",
        subtitle: "DevCrewState & conditional routers",
        layer: "Orchestrator",
        position: { x: 250, y: 150 },
        sourcePath: "backend/graph/workflow.py, backend/graph/state.py, backend/graph/nodes.py",
        responsibility:
          "Manages shared typed workflow state and conditional transitions (route_after_planner, route_after_architect, route_after_developer) plus handle_failure_node.",
        input: "Initial DevCrewState populated from WorkflowRunRequest.",
        output: "Final DevCrewState containing plan, architecture, diff previews, review report, errors, and metadata.",
        technologies: ["LangGraph", "TypedDict", "Pydantic"],
        communicatesWith: ["Planner Agent", "Architect Agent", "Developer Agent", "Reviewer Agent", "Failure Handler"],
      },
      {
        id: "planner",
        label: "Planner Agent",
        subtitle: "Structured DevelopmentPlan",
        layer: "Agent",
        position: { x: 520, y: 20 },
        sourcePath: "backend/agents/planner.py",
        responsibility:
          "Breaks the user's software requirement into a validated, structured DevelopmentPlan before design begins.",
        input: "requirement string from DevCrewState.",
        output: "DevelopmentPlan Pydantic model stored in state.",
        technologies: ["Python", "Pydantic", "Google GenAI"],
        communicatesWith: ["Google GenAI Core", "LangGraph StateGraph"],
      },
      {
        id: "architect",
        label: "Architect Agent",
        subtitle: "SystemArchitecture schema",
        layer: "Agent",
        position: { x: 520, y: 150 },
        sourcePath: "backend/agents/architect.py",
        responsibility:
          "Designs component boundaries, modules, and technical specifications validated against SystemArchitecture.",
        input: "Validated DevelopmentPlan from Planner.",
        output: "SystemArchitecture Pydantic model stored in state.",
        technologies: ["Python", "Pydantic", "Google GenAI"],
        communicatesWith: ["Google GenAI Core", "LangGraph StateGraph"],
      },
      {
        id: "developer",
        label: "Developer Agent",
        subtitle: "Read-only implementation preview",
        layer: "Agent",
        position: { x: 520, y: 280 },
        sourcePath: "backend/agents/developer.py",
        responsibility:
          "Runs preview_code_implementation to generate proposed code files and unified diffs without writing directly to disk.",
        input: "Validated DevelopmentPlan & SystemArchitecture (when include_developer=True).",
        output: "DeveloperOutput + FileDiffPreview list via SafeWorkspaceManager.",
        technologies: ["Python", "Pydantic", "difflib"],
        communicatesWith: ["Google GenAI Core", "Safe Workspace", "LangGraph StateGraph"],
      },
      {
        id: "reviewer",
        label: "Reviewer Agent",
        subtitle: "Code review & ReviewReport",
        layer: "Agent",
        position: { x: 520, y: 410 },
        sourcePath: "backend/agents/reviewer.py",
        responsibility:
          "Combines static analysis findings with LLM review to emit a structured ReviewReport with severity and approval verdict.",
        input: "DeveloperOutput generated files (when include_reviewer=True).",
        output: "ReviewReport Pydantic model stored in state.",
        technologies: ["Python", "Pydantic", "Google GenAI"],
        communicatesWith: ["AST Static Check", "Google GenAI Core", "LangGraph StateGraph"],
      },
      {
        id: "gemini",
        label: "Google GenAI Core",
        subtitle: "google-genai + Tenacity retries",
        layer: "LLM",
        position: { x: 820, y: 80 },
        sourcePath: "backend/core/gemini.py",
        responsibility:
          "Centralized Gemini client wrapper enforcing structured Pydantic JSON parsing and retrying transient 408/429/5xx or network failures (max 3 attempts, 1–8s exponential backoff).",
        input: "Prompt payload + target Pydantic response schema.",
        output: "Validated Pydantic model instance or typed GeminiError.",
        technologies: ["google-genai", "Tenacity", "httpx2"],
        communicatesWith: ["Planner Agent", "Architect Agent", "Developer Agent", "Reviewer Agent"],
      },
      {
        id: "workspace",
        label: "Safe Workspace",
        subtitle: "Diff preview & guarded writes",
        layer: "Safety",
        position: { x: 820, y: 245 },
        sourcePath: "backend/tools/workspace.py",
        responsibility:
          "Sandboxed file previewer/writer restricted to one project slug. Blocks path traversal, symlink escapes, protected files, and secret leaks; requires explicit approved=True to write.",
        input: "GeneratedFile list, project_slug, and approval flag.",
        output: "Unified diffs during preview, or DeveloperApplyResponse on approved write.",
        technologies: ["Python", "pathlib", "difflib"],
        communicatesWith: ["Developer Agent", "FastAPI Routers"],
      },
      {
        id: "static_check",
        label: "AST Static Check",
        subtitle: "Secret & unsafe pattern scanner",
        layer: "Tool",
        position: { x: 820, y: 395 },
        sourcePath: "backend/tools/static_check.py",
        responsibility:
          "Parses generated Python files with the AST module to detect hardcoded secrets, subprocess invocations, unsafe YAML/pickle loaders, and weak md5/sha1 hashes.",
        input: "GeneratedFile sequence from Developer Agent.",
        output: "Structured ReviewFinding list with severity and category.",
        technologies: ["Python AST"],
        communicatesWith: ["Reviewer Agent"],
      },
      {
        id: "storage",
        label: "SQLite Storage",
        subtitle: "workflow_runs audit table",
        layer: "Data",
        position: { x: 250, y: 340 },
        sourcePath: "backend/core/storage.py",
        responsibility:
          "Persists complete run records including serialized plan, architecture, developer output, diff previews, review report, errors, approval_status, and applied file lists.",
        input: "Completed or failed workflow state and approval updates.",
        output: "WorkflowRunRecord and indexed WorkflowRunSummary entries.",
        technologies: ["SQLite", "Pydantic JSON"],
        communicatesWith: ["FastAPI Routers", "LangGraph StateGraph"],
      },
    ],
    edges: [
      { id: "dc-1", source: "api", target: "graph", label: "run request" },
      { id: "dc-2", source: "graph", target: "planner", label: "start" },
      { id: "dc-3", source: "planner", target: "architect", label: "valid plan", conditional: true },
      { id: "dc-4", source: "architect", target: "developer", label: "include_dev", conditional: true },
      { id: "dc-5", source: "developer", target: "reviewer", label: "include_rev", conditional: true },
      { id: "dc-6", source: "planner", target: "gemini", label: "structured JSON" },
      { id: "dc-7", source: "architect", target: "gemini", label: "structured JSON" },
      { id: "dc-8", source: "developer", target: "gemini", label: "structured JSON" },
      { id: "dc-9", source: "reviewer", target: "gemini", label: "structured JSON" },
      { id: "dc-10", source: "developer", target: "workspace", label: "diff preview" },
      { id: "dc-11", source: "api", target: "workspace", label: "apply (approved=True)", conditional: true },
      { id: "dc-12", source: "reviewer", target: "static_check", label: "AST scan" },
      { id: "dc-13", source: "graph", target: "storage", label: "persist run" },
    ],
  },
  {
    projectSlug: "tutortalk",
    shortLabel: "TutorTalk",
    tagline:
      "Django 5.2 multi-notebook study platform using PyJWT auth, PyMuPDF text/image extraction, Django ORM, and Gemini 2.5 Flash.",
    repoUrl: "https://github.com/adhil143/TutorTalk",
    stackHighlights: [
      "Django 5.2",
      "PyJWT",
      "PyMuPDF (fitz)",
      "Gemini 2.5 Flash",
      "Django ORM",
      "Mermaid.js",
      "SQLite / PostgreSQL",
    ],
    explanation:
      "TutorTalk is actually implemented as a Django 5.2.14 full-stack application (no vector database). Learners authenticate with PyJWT-protected routes, upload PDFs parsed by PyMuPDF (fitz) to extract both raw text and embedded figures, and store everything in Django ORM models. Rather than embedding chunks, notebook_workspace and send_chat assemble source-scoped context directly from the learner's selected Note records and pass it to Gemini 2.5 Flash to generate Markdown + Mermaid.js summaries, flashcards, MCQs, and grounded tutor chat replies.",
    designNotes: [
      "PyMuPDF (fitz) extracts both document text (saved to Note.content) and embedded diagrams/photos (saved to media/notes/ and referenced inside summaries).",
      "Context scoping is explicit and relational: toggling sources controls which Note.content entries are passed to Gemini inside send_chat.",
      "Flashcards and Quizzes are persisted per Note so learners don't pay redundant LLM calls once generated.",
      "Django ORM runs SQLite by default and includes psycopg2-binary for PostgreSQL deployments.",
    ],
    defaultNodeId: "django_ui",
    nodes: [
      {
        id: "django_ui",
        label: "Django Web App",
        subtitle: "Landing · Notebook Hub · Workspace",
        layer: "Client",
        position: { x: 0, y: 155 },
        sourcePath: "ai_study_assistant/core/urls.py, core/templates/core/",
        responsibility:
          "Serves server-rendered notebook hub, multi-source workspace, source toggle controls, upload progress, and chat UI routes.",
        input: "HTTP requests across /, /app/, /app/notebook/<id>/, /send_chat/, /register/, /login/, /logout/.",
        output: "Rendered HTML study views and JSON chat responses.",
        technologies: ["Django Templates", "HTML", "CSS", "JavaScript"],
        communicatesWith: ["JWT Auth Guard", "PDF Processor", "Source Context Builder"],
      },
      {
        id: "jwt_auth",
        label: "JWT Auth Guard",
        subtitle: "PyJWT login & route decorator",
        layer: "Safety",
        position: { x: 255, y: 30 },
        sourcePath: "ai_study_assistant/core/views.py",
        responsibility:
          "Generates and verifies 24-hour JWT tokens via generate_jwt_token / decode_jwt_token and guards notebook views with @jwt_login_required.",
        input: "User credentials or auth token on protected routes.",
        output: "Authenticated User context or redirect/unauthorized response.",
        technologies: ["PyJWT", "Django Auth"],
        communicatesWith: ["Django Web App", "Django ORM DB"],
      },
      {
        id: "pdf_ingest",
        label: "PyMuPDF Ingestion",
        subtitle: "Text + embedded image extraction",
        layer: "Tool",
        position: { x: 255, y: 175 },
        sourcePath: "ai_study_assistant/core/views.py (extract_pdf_images)",
        responsibility:
          "Opens uploaded PDFs with fitz (PyMuPDF), extracts text into Note.content, and exports embedded figures/diagrams to media/notes/.",
        input: "Uploaded PDF file from notebook workspace.",
        output: "Extracted raw text and saved image URLs for summary embedding.",
        technologies: ["PyMuPDF (fitz)", "Python"],
        communicatesWith: ["Django Web App", "Django ORM DB", "Gemini 2.5 Flash"],
      },
      {
        id: "orm_db",
        label: "Django ORM DB",
        subtitle: "Notebook · Note · Flashcard · Quiz",
        layer: "Data",
        position: { x: 255, y: 335 },
        sourcePath: "ai_study_assistant/core/models.py",
        responsibility:
          "Persists User notebooks, uploaded Notes (content + summary), generated Flashcards (Q/A), MCQ Quizzes, and per-notebook ChatMessage history.",
        input: "ORM writes from auth, upload, study-aid, and chat handlers.",
        output: "Scoped records queried by notebook_id and selected note_ids.",
        technologies: ["Django ORM", "SQLite", "psycopg2-binary"],
        communicatesWith: ["JWT Auth Guard", "PyMuPDF Ingestion", "Source Context Builder", "Study Outputs"],
      },
      {
        id: "context_builder",
        label: "Source Context Builder",
        subtitle: "Toggle-scoped prompt assembly",
        layer: "Orchestrator",
        position: { x: 540, y: 175 },
        sourcePath: "ai_study_assistant/core/views.py (notebook_workspace, send_chat)",
        responsibility:
          "Gathers text strictly from the user's toggled Note sources (no vector DB) and formats task prompts for summaries, flashcards, quizzes, or tutor Q&A.",
        input: "Selected Note.content records + user action or chat message.",
        output: "Structured prompt instructing Markdown/Mermaid/JSON outputs.",
        technologies: ["Django 5.2", "Python"],
        communicatesWith: ["Django Web App", "Django ORM DB", "Gemini 2.5 Flash"],
      },
      {
        id: "gemini",
        label: "Gemini 2.5 Flash",
        subtitle: "google-generativeai SDK",
        layer: "LLM",
        position: { x: 820, y: 175 },
        sourcePath: "ai_study_assistant/core/views.py",
        responsibility:
          "Executes model.generate_content() to produce rich study summaries with Mermaid.js diagrams, 5–8 flashcards, multiple-choice quizzes, and tutor replies.",
        input: "Task-specific grounded prompt from Source Context Builder.",
        output: "Markdown + Mermaid summary, flashcard/quiz items, or chat text.",
        technologies: ["Gemini 2.5 Flash", "google-generativeai"],
        communicatesWith: ["Source Context Builder", "PyMuPDF Ingestion", "Study Outputs"],
      },
      {
        id: "outputs",
        label: "Study Output Views",
        subtitle: "Summaries · Mermaid · Cards · Quizzes",
        layer: "Client",
        position: { x: 820, y: 335 },
        sourcePath: "ai_study_assistant/core/templates/core/",
        responsibility:
          "Renders persisted Markdown summaries with embedded PDF images and Mermaid.js charts, interactive flashcards, MCQ quizzes, and notebook chat.",
        input: "Stored Note.summary, Flashcard, Quiz, and ChatMessage records.",
        output: "Interactive study views inside the notebook workspace.",
        technologies: ["Mermaid.js", "Markdown", "Django Templates"],
        communicatesWith: ["Gemini 2.5 Flash", "Django ORM DB"],
      },
    ],
    edges: [
      { id: "tt-1", source: "django_ui", target: "jwt_auth", label: "token check" },
      { id: "tt-2", source: "django_ui", target: "pdf_ingest", label: "upload PDF" },
      { id: "tt-3", source: "pdf_ingest", target: "orm_db", label: "save Note.content" },
      { id: "tt-4", source: "jwt_auth", target: "orm_db", label: "load User" },
      { id: "tt-5", source: "django_ui", target: "context_builder", label: "toggled sources" },
      { id: "tt-6", source: "orm_db", target: "context_builder", label: "Note text" },
      { id: "tt-7", source: "context_builder", target: "gemini", label: "grounded prompt" },
      { id: "tt-8", source: "pdf_ingest", target: "gemini", label: "auto-summary", conditional: true },
      { id: "tt-9", source: "gemini", target: "outputs", label: "Mermaid / QA / chat" },
      { id: "tt-10", source: "outputs", target: "orm_db", label: "persist study aids" },
    ],
  },
  {
    projectSlug: "askdb",
    shortLabel: "AskDB",
    tagline:
      "React + FastAPI NL-to-SQL engine using ChromaDB (Ollama nomic-embed-text), LangChain LCEL with ChatOllama llama3 (temp=0), and a HITL write guard.",
    repoUrl: "https://github.com/adhil143/AskDB",
    stackHighlights: [
      "React + Vite + TS",
      "FastAPI",
      "LangChain LCEL",
      "ChromaDB",
      "Ollama (llama3)",
      "nomic-embed-text",
      "SQLAlchemy",
    ],
    explanation:
      "AskDB splits work between offline schema indexing and an online RAG-to-SQL pipeline. Offline, semantic_layer.py and build_index.py serialize database table descriptions and embed them into a persistent ChromaDB collection (schema_index) via local Ollama nomic-embed-text embeddings. At query time, FastAPI routes requests by the X-Database header into an LCEL chain that retrieves top-k relevant tables, injects few_shot_examples.yaml, and calls ChatOllama(model='llama3', temperature=0) for deterministic SQL. Before execution, hitl_guard.py intercepts any mutating keyword (INSERT/UPDATE/DELETE/DROP) and triggers ApprovalModal in React requiring explicit 'CONFIRM' before /api/approve executes it.",
    designNotes: [
      "Source inspection confirms the active LLM in agent/sql_chain.py is ChatOllama(model='llama3', temperature=0) with local Ollama embeddings (nomic-embed-text).",
      "X-Database header allows switching between registered SQLite (e.g., olist.db) and PostgreSQL databases dynamically.",
      "HITL guard blocks silent data mutations: read-only SELECT executes automatically while mutating SQL pauses for human confirmation.",
      "Every query execution is persisted to the QueryLog table via SQLAlchemy for observability and debugging.",
    ],
    defaultNodeId: "frontend",
    nodes: [
      {
        id: "frontend",
        label: "React + Vite UI",
        subtitle: "Query Console · Charts · ApprovalModal",
        layer: "Client",
        position: { x: 0, y: 165 },
        sourcePath: "frontend/src/App.tsx, components/ResultsTable.tsx, ResultsChart.tsx, ApprovalModal.tsx",
        responsibility:
          "Collects plain-English questions, manages active DB selection, renders tabular results & dynamic charts, and presents ApprovalModal for guarded SQL writes.",
        input: "User natural-language question and DB selection.",
        output: "POST /api/query and POST /api/approve requests with X-Database header.",
        technologies: ["React", "TypeScript", "Vite"],
        communicatesWith: ["FastAPI Backend"],
      },
      {
        id: "fastapi",
        label: "FastAPI Backend",
        subtitle: "/api/query · /api/approve · /api/schema",
        layer: "API",
        position: { x: 245, y: 165 },
        sourcePath: "api/main.py, api/routes/query.py, schema.py, databases.py",
        responsibility:
          "Handles CORS, parses the X-Database header (default olist_db), invokes run_query, and gates explicit write approvals through /api/approve.",
        input: "QueryRequest or ApproveRequest JSON payload.",
        output: "QueryResponse (sql, results, tables_used, requires_approval, latency_ms).",
        technologies: ["FastAPI", "Pydantic", "Python"],
        communicatesWith: ["React + Vite UI", "RAG Retriever", "HITL Guard", "SQLAlchemy DB Layer"],
      },
      {
        id: "indexer",
        label: "Semantic Layer & Indexer",
        subtitle: "build_index.py · few_shot YAML",
        layer: "Tool",
        position: { x: 245, y: 15 },
        sourcePath: "agent/semantic_layer.py, agent/build_index.py, agent/few_shot_examples.yaml",
        responsibility:
          "Serializes table/column descriptions and stores few-shot SQL examples used to ground schema retrieval and in-context prompting.",
        input: "Target database schema metadata & YAML examples.",
        output: "Indexed table documents pushed into ChromaDB.",
        technologies: ["Python", "YAML"],
        communicatesWith: ["ChromaDB Store", "LCEL SQL Chain"],
      },
      {
        id: "chroma",
        label: "ChromaDB Store",
        subtitle: "schema_index + nomic-embed-text",
        layer: "Data",
        position: { x: 520, y: 15 },
        sourcePath: "agent/retriever.py, chroma_store/",
        responsibility:
          "Persistent local vector store running OllamaEmbeddingFunction (nomic-embed-text at localhost:11434) for cosine-similarity schema lookup.",
        input: "Table metadata documents (index) or user question embedding (query).",
        output: "Top-k semantically relevant table schema definitions.",
        technologies: ["ChromaDB", "Ollama Embeddings"],
        communicatesWith: ["Semantic Layer & Indexer", "RAG Retriever"],
      },
      {
        id: "retriever",
        label: "RAG Retriever",
        subtitle: "get_relevant_schema()",
        layer: "Orchestrator",
        position: { x: 520, y: 165 },
        sourcePath: "agent/retriever.py",
        responsibility:
          "Queries ChromaDB for only the tables relevant to the user question so irrelevant DDL never bloats LLM prompts.",
        input: "Natural-language question + db_key.",
        output: "Compact formatted schema text block.",
        technologies: ["Python", "ChromaDB"],
        communicatesWith: ["FastAPI Backend", "ChromaDB Store", "LCEL SQL Chain"],
      },
      {
        id: "sql_chain",
        label: "LCEL SQL Chain",
        subtitle: "ChatOllama(llama3, temp=0)",
        layer: "LLM",
        position: { x: 520, y: 315 },
        sourcePath: "agent/sql_chain.py",
        responsibility:
          "Composes schema context, few-shot YAML examples, and ChatPromptTemplate via LangChain LCEL into deterministic SQL generation using local llama3 at temperature=0.",
        input: "User question, retrieved schema block, few-shot examples.",
        output: "Parsed raw SQL query string.",
        technologies: ["LangChain LCEL", "Ollama (llama3)", "langchain-community"],
        communicatesWith: ["RAG Retriever", "Semantic Layer & Indexer", "HITL Guard"],
      },
      {
        id: "hitl",
        label: "HITL Safety Guard",
        subtitle: "check_sql() write interceptor",
        layer: "Safety",
        position: { x: 805, y: 165 },
        sourcePath: "agent/hitl_guard.py",
        responsibility:
          "Inspects generated SQL via regex for INSERT, UPDATE, DELETE, DROP, etc. Lets pure SELECT run immediately and flags mutations for explicit human CONFIRM approval.",
        input: "Raw generated SQL string.",
        output: "Allow execution or return requires_approval=True with reason.",
        technologies: ["Python Regex"],
        communicatesWith: ["LCEL SQL Chain", "FastAPI Backend", "SQLAlchemy DB Layer"],
      },
      {
        id: "database",
        label: "SQLAlchemy DB Layer",
        subtitle: "SQLite / PostgreSQL + QueryLog",
        layer: "Data",
        position: { x: 805, y: 315 },
        sourcePath: "model/database.py, model/database_registry.py, model/schema.py",
        responsibility:
          "Resolves database engine by registry key, executes validated SQL against SQLite (data/olist.db) or PostgreSQL, and records execution logs in QueryLog.",
        input: "Approved SQL query + db_key.",
        output: "Result rows, table names used, and persisted QueryLog entry.",
        technologies: ["SQLAlchemy", "SQLite", "PostgreSQL"],
        communicatesWith: ["HITL Safety Guard", "FastAPI Backend"],
      },
    ],
    edges: [
      { id: "ad-1", source: "frontend", target: "fastapi", label: "POST /api/query" },
      { id: "ad-2", source: "indexer", target: "chroma", label: "embed schema" },
      { id: "ad-3", source: "fastapi", target: "retriever", label: "X-Database" },
      { id: "ad-4", source: "retriever", target: "chroma", label: "cosine search" },
      { id: "ad-5", source: "retriever", target: "sql_chain", label: "top-k tables" },
      { id: "ad-6", source: "indexer", target: "sql_chain", label: "few-shot YAML", conditional: true },
      { id: "ad-7", source: "sql_chain", target: "hitl", label: "generated SQL" },
      { id: "ad-8", source: "hitl", target: "database", label: "SELECT allowed" },
      { id: "ad-9", source: "hitl", target: "fastapi", label: "write → CONFIRM", conditional: true },
      { id: "ad-10", source: "database", target: "fastapi", label: "rows + latency" },
    ],
  },
  {
    projectSlug: "ultron",
    shortLabel: "ULTRON",
    tagline:
      "Next.js 16.5 Voice AI PWA connecting Web Speech input, Gemini 2.5 Flash structured JSON, ElevenLabs streaming TTS, and OAuth-scoped Google Calendar & YouTube.",
    repoUrl: "https://github.com/adhil143/ultron",
    liveUrl: "https://ultron-bay-seven.vercel.app",
    stackHighlights: [
      "Next.js 16.5",
      "TypeScript",
      "Gemini 2.5 Flash",
      "ElevenLabs TTS",
      "Google OAuth",
      "Google Calendar API",
      "YouTube Data API",
      "Web Audio API",
    ],
    explanation:
      "ULTRON is a voice-first Next.js 16.5 Progressive Web App. SpeechRecognition captures live voice commands in the browser and forwards them to server-side App Router endpoints (/api/chat, /api/morning-brief, /api/meeting-summary, /api/google/calendar). /api/chat invokes Gemini 2.5 Flash with a strict CHAT_RESPONSE_SCHEMA returning spoken reply text, language (en/hinglish), extracted memories, and optional calendarIntent. Replies stream back as mp3_44100_128 audio via /api/tts (ElevenLabs) into a Web Audio MediaSource + real-time AudioContext analyser that drives the reactive UI core, while encrypted HTTP-only OAuth cookies securely scope Google Calendar and YouTube API calls.",
    designNotes: [
      "Structured JSON schema (CHAT_RESPONSE_SCHEMA) lets a single Gemini 2.5 Flash turn return spoken reply text, new memories, and calendar intents simultaneously.",
      "ElevenLabs audio streams through /api/tts so ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID never touch the client.",
      "Google OAuth tokens are encrypted inside HTTP-only cookies (auth-crypto.ts) with incremental readonly/write scopes for Calendar and YouTube.",
      "ServiceWorkerRegister and manifest.webmanifest make the command center installable as a mobile/desktop PWA.",
    ],
    defaultNodeId: "pwa",
    nodes: [
      {
        id: "pwa",
        label: "Next.js Voice PWA",
        subtitle: "SpeechRecognition · MediaSource Audio",
        layer: "Client",
        position: { x: 0, y: 165 },
        sourcePath: "src/components/UltronCommandCenter.tsx, ServiceWorkerRegister.tsx",
        responsibility:
          "Captures voice transcripts via Web Speech API, maintains conversation & memory state, plays streamed ElevenLabs MP3 audio via MediaSource, and drives reactive UI visuals using Web Audio AudioContext.",
        input: "User voice speech, text prompts, and quick action triggers.",
        output: "Calls to /api/chat, /api/tts, /api/google/calendar, /api/morning-brief, /api/meeting-summary.",
        technologies: ["Next.js 16.5", "React 19", "Web Speech API", "Web Audio API"],
        communicatesWith: ["App Router APIs", "ElevenLabs TTS Route"],
      },
      {
        id: "api_routes",
        label: "App Router APIs",
        subtitle: "/api/chat · /api/morning-brief · /api/calendar",
        layer: "API",
        position: { x: 265, y: 165 },
        sourcePath: "src/app/api/chat/route.ts (plus health, auth/google/status, morning-brief, meeting-summary)",
        responsibility:
          "Server-side orchestration layer validating payloads, reading encrypted Google OAuth sessions, pulling schedule context when requested, and routing structured responses.",
        input: "ChatRequestBody (message, history, memories, timezone, nowIso).",
        output: "JSON response containing reply, language, extractedMemories, and calendarIntent actions.",
        technologies: ["Next.js Route Handlers", "TypeScript"],
        communicatesWith: ["Next.js Voice PWA", "Google OAuth Session", "Gemini 2.5 Flash", "Google APIs Helper"],
      },
      {
        id: "oauth",
        label: "Google OAuth Session",
        subtitle: "Encrypted cookie & scope guards",
        layer: "Safety",
        position: { x: 265, y: 335 },
        sourcePath: "src/lib/google-oauth.ts, src/lib/auth-crypto.ts",
        responsibility:
          "Encrypts/decrypts Google OAuth tokens in the ultron_google_session cookie and verifies scoped permissions (calendar.readonly, calendar.events, youtube.readonly, youtube.force-ssl).",
        input: "Incoming request cookies and required API scope.",
        output: "Verified GoogleSession (accessToken + scopes) or unauthorized status.",
        technologies: ["Encrypted Cookies", "OAuth 2.0", "TypeScript"],
        communicatesWith: ["App Router APIs", "Google APIs Helper"],
      },
      {
        id: "gemini",
        label: "Gemini 2.5 Flash",
        subtitle: "@google/genai + JSON schema",
        layer: "LLM",
        position: { x: 560, y: 90 },
        sourcePath: "src/lib/gemini.ts",
        responsibility:
          "Runs gemini-2.5-flash with ULTRON_SYSTEM_CORE, injected memories, optional calendar events, and CHAT_RESPONSE_SCHEMA to return structured spoken replies, language mode, extracted memories, and calendar intents.",
        input: "Prompt with history, memories, timezone, and optional calendar events.",
        output: "Typed GeminiChatPayload JSON.",
        technologies: ["@google/genai", "Gemini 2.5 Flash"],
        communicatesWith: ["App Router APIs"],
      },
      {
        id: "tts",
        label: "ElevenLabs TTS Route",
        subtitle: "/api/tts streaming MP3 proxy",
        layer: "External",
        position: { x: 560, y: 245 },
        sourcePath: "src/app/api/tts/route.ts",
        responsibility:
          "Proxies spoken reply text server-side to ElevenLabs text-to-speech stream endpoint (mp3_44100_128, optimize_streaming_latency=3) so keys remain hidden.",
        input: "POST /api/tts with { text }.",
        output: "Streamed MP3 audio chunks played by MediaSource.",
        technologies: ["ElevenLabs API", "Streaming HTTP"],
        communicatesWith: ["Next.js Voice PWA"],
      },
      {
        id: "google_apis",
        label: "Google APIs Helper",
        subtitle: "Calendar & YouTube Data APIs",
        layer: "External",
        position: { x: 830, y: 245 },
        sourcePath: "src/lib/google-apis.ts",
        responsibility:
          "Executes timezone-aware Google Calendar fetches (fetchTodayCalendarEvents), event creation (createCalendarEvent), and YouTube Data API helpers using OAuth access tokens.",
        input: "Verified OAuth accessToken, timezone, or CalendarIntent payload.",
        output: "Calendar events list, created event confirmation, or YouTube stats/items.",
        technologies: ["Google Calendar API", "YouTube Data API", "Intl"],
        communicatesWith: ["App Router APIs", "Google OAuth Session"],
      },
    ],
    edges: [
      { id: "ul-1", source: "pwa", target: "api_routes", label: "POST /api/chat" },
      { id: "ul-2", source: "api_routes", target: "oauth", label: "read cookie" },
      { id: "ul-3", source: "api_routes", target: "gemini", label: "prompt + memories" },
      { id: "ul-4", source: "gemini", target: "api_routes", label: "JSON schema" },
      { id: "ul-5", source: "api_routes", target: "google_apis", label: "calendar / YT", conditional: true },
      { id: "ul-6", source: "oauth", target: "google_apis", label: "scoped token" },
      { id: "ul-7", source: "api_routes", target: "pwa", label: "reply + memories" },
      { id: "ul-8", source: "pwa", target: "tts", label: "POST /api/tts" },
      { id: "ul-9", source: "tts", target: "pwa", label: "MP3 audio stream" },
    ],
  },
];
