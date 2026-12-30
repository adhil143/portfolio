export type ProjectCategory =
  | "All"
  | "AI/ML"
  | "Generative AI"
  | "Backend"
  | "Full-Stack"
  | "IoT"
  | "Blockchain"
  | "Research";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI/ML",
  "Generative AI",
  "Backend",
  "Full-Stack",
  "IoT",
  "Blockchain",
  "Research",
];

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectArchitectureNode {
  label: string;
  detail: string;
}

export interface TechRationaleItem {
  tech: string;
  reason: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  /** Primary display badge on cards */
  category: Exclude<ProjectCategory, "All">;
  /** All filter categories this project accurately belongs to */
  categories: Exclude<ProjectCategory, "All">[];
  timeline?: string;
  description: string;
  problem: string;
  whyBuilt: string;
  solution: string;
  contribution: string;
  technologies: string[];
  techRationale: TechRationaleItem[];
  challenges: string[];
  learnings: string[];
  /** Only verified results from project documentation or resume */
  results?: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  architectureNodes: ProjectArchitectureNode[];
  featured: boolean;
}

export interface SkillItem {
  name: string;
  tag: string;
  /** Optional aliases to match project tags cleanly */
  aliases?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  status: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  outcomes: string[];
  relatedProjectSlugs?: string[];
}

export interface ResearchItem {
  id: string;
  title: string;
  domain: string;
  summary: string;
  methodology: string[];
  keywords: string[];
  publicationStatus: string;
  venue?: string;
  pdfUrl?: string;
  relatedProjectSlug: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://adhil-portfolio-nu.vercel.app";

export const PERSONAL_INFO = {
  name: "Adhil",
  title: "AI/ML Engineer | Software Developer",
  heroHeading: "Hi, I'm Adhil.",
  heroTagline: "Building Intelligent Systems. Engineering What's Next.",
  heroSupporting:
    "AI/ML Engineer and Software Developer specializing in Generative AI, Retrieval-Augmented Generation, explainable ML, and production-minded full-stack systems.",
  typingRoles: [
    "AI/ML Engineer",
    "Software Developer",
    "Generative AI Engineer",
    "Full-Stack Developer",
  ],
  introduction:
    "I'm a Computer Science graduate (Class of 2026) passionate about building intelligent systems and practical software. I work at the intersection of Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack Development—turning complex problems into reliable, usable products rather than isolated notebooks.",
  aboutHighlights: [
    {
      title: "AI & Software Engineering Core",
      description:
        "Grounded in Computer Science fundamentals with a focus on bridging classical ML pipelines, modern LLMs, and clean software architecture.",
    },
    {
      title: "End-to-End Product Delivery",
      description:
        "From relational schema modeling and FastAPI/Flask backends to responsive React & Next.js interfaces, I ship complete, testable systems.",
    },
    {
      title: "RAG, LLMs & Agentic Workflows",
      description:
        "Hands-on engineering with Retrieval-Augmented Generation, ChromaDB vector search, LangChain LCEL, structured prompting, and self-healing execution loops.",
    },
    {
      title: "Research Meets Practical Utility",
      description:
        "Co-authored and presented IoT-ML research at ICDIES-2026 while building applied tools across healthcare screening, databases, finance, and hiring.",
    },
  ],
  education: {
    degree: "B.E. Computer Science and Engineering",
    institution: "RR Institute of Technology, Bengaluru",
    graduationYear: "2026",
    cgpa: "8.5/10",
    highlights: [
      "Core coursework across Data Structures & Algorithms, Database Management Systems, Machine Learning, and Software Engineering.",
      "Completed applied research and capstone work in Explainable AI for healthcare, IoT disaster prediction (ICDIES-2026), and privacy-preserving electronic voting.",
    ],
  },
  higherSecondary: {
    qualification: "Higher Secondary Education (Grade 12)",
    institution: "Catholicate Higher Secondary School, Kerala",
    period: "2020 – 2022",
    score: "94.00%",
  },
  achievements: [
    "Co-authored and presented IoT + Machine Learning disaster prediction research at ICDIES-2026 (>90% accuracy on 5,000+ sensor samples).",
    "Completed 250+ hours of structured Python full-stack, REST API, and relational database engineering training at Pentagon Space.",
    "Solved 50+ Data Structures & Algorithms problems on LeetCode and HackerRank.",
    "Built and demonstrated a real-time face recognition attendance system using OpenCV to department faculty.",
    "Earned 4+ certifications across Advanced Python, Relational Database Design (SQL), and Generative AI.",
  ],
  contact: {
    email: "adhilshroff@gmail.com",
    github: "https://github.com/adhil143",
    githubUsername: "adhil143",
    linkedin: "https://linkedin.com/in/adhil11",
    location: "Bengaluru, India",
    resumePath: "/resume/Adhil_Resume.pdf",
  },
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    name: "Programming Languages",
    description:
      "Core languages used across AI/ML pipelines, backend services, systems fundamentals, and web interfaces.",
    items: [
      { name: "Python", tag: "AI/ML & Backend" },
      { name: "JavaScript", tag: "Interactive Web" },
      { name: "TypeScript", tag: "Type-Safe Apps" },
      { name: "SQL", tag: "Relational Queries" },
      { name: "Java", tag: "OOP & Systems" },
      { name: "C", tag: "Core Fundamentals" },
      { name: "C++", tag: "Algorithms & DSA" },
    ],
  },
  {
    id: "frontend",
    name: "Frontend Development",
    description:
      "Component-driven interfaces, accessible layouts, data visualizations, 3D WebGL, and modern App Router architectures.",
    items: [
      { name: "React", tag: "Component UI", aliases: ["React.js"] },
      { name: "Next.js", tag: "App Router & SSR" },
      { name: "Tailwind CSS", tag: "Design Systems" },
      { name: "Recharts", tag: "Data Visualization" },
      { name: "Plotly.js", tag: "Interactive Charts" },
      { name: "Three.js", tag: "3D WebGL" },
      { name: "HTML", tag: "Semantic Markup" },
      { name: "CSS", tag: "Responsive Layouts" },
    ],
  },
  {
    id: "backend",
    name: "Backend Development",
    description:
      "Async Python APIs, Java Spring Boot services, ML inference endpoints, authentication flows, and ORM-backed backends.",
    items: [
      { name: "FastAPI", tag: "Async Python APIs" },
      { name: "Flask", tag: "ML & Web Services" },
      { name: "Django", tag: "Web Framework" },
      { name: "Spring Boot", tag: "Java Microservices" },
      { name: "REST APIs", tag: "Service Architecture" },
      { name: "SQLAlchemy", tag: "ORM & Modeling" },
      { name: "JWT", tag: "Auth & Security" },
    ],
  },
  {
    id: "aiml",
    name: "AI & Machine Learning",
    description:
      "Classical supervised learning, ensemble modeling, computer vision, 3D reconstruction, and explainable AI.",
    items: [
      { name: "Machine Learning", tag: "Supervised & Ensemble" },
      { name: "Scikit-learn", tag: "Pipelines & Metrics" },
      { name: "XGBoost", tag: "Gradient Boosting" },
      { name: "Random Forest", tag: "Ensemble Classifier" },
      { name: "SHAP", tag: "Explainable AI" },
      { name: "YOLOv8", tag: "Object Detection" },
      { name: "OpenCV", tag: "Computer Vision" },
      { name: "Open3D", tag: "3D Point Clouds" },
      { name: "NLP", tag: "Text Processing" },
      { name: "Pandas", tag: "Data Wrangling" },
      { name: "NumPy", tag: "Numerical Computing" },
    ],
  },
  {
    id: "genai",
    name: "Generative AI & Agentic Systems",
    description:
      "Multi-agent orchestration, Retrieval-Augmented Generation, vector grounding, local LLMs, and voice AI workflows.",
    items: [
      { name: "Generative AI", tag: "Foundation Models" },
      { name: "LangGraph", tag: "Multi-Agent Graphs" },
      { name: "LangChain", tag: "LCEL & Workflows" },
      { name: "RAG", tag: "Context Retrieval" },
      { name: "Gemini API", tag: "Multimodal LLMs", aliases: ["Google GenAI"] },
      { name: "Ollama", tag: "Local LLMs" },
      { name: "LLM Integration", tag: "Structured Outputs" },
      { name: "Prompt Engineering", tag: "Context & Guardrails" },
    ],
  },
  {
    id: "databases",
    name: "Databases & Infrastructure",
    description:
      "Relational databases, vector stores, containerization, and decentralized smart-contract verification.",
    items: [
      { name: "PostgreSQL", tag: "Production SQL" },
      { name: "MySQL", tag: "Relational DB" },
      { name: "SQLite", tag: "Embedded Storage" },
      { name: "ChromaDB", tag: "Vector Database" },
      { name: "Docker", tag: "Containerization" },
      { name: "Ethereum", tag: "Blockchain Network" },
      { name: "Solidity", tag: "Smart Contracts" },
    ],
  },
  {
    id: "tools",
    name: "Tools & Platforms",
    description:
      "Developer tooling, API verification, interactive UIs, hardware telemetry nodes, and voice/bot integrations.",
    items: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration & CI" },
      { name: "Postman", tag: "API Testing" },
      { name: "VS Code", tag: "Primary IDE" },
      { name: "Streamlit", tag: "ML App Prototyping" },
      { name: "ESP32", tag: "Edge Hardware" },
      { name: "IoT", tag: "Sensor Telemetry" },
      { name: "Web Speech API", tag: "Live Audio Input" },
      { name: "Telegram Bot API", tag: "Bot Automation" },
      { name: "ElevenLabs", tag: "Voice Synthesis" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "devcrew-ai",
    title: "DevCrew AI",
    subtitle: "Multi-Agent Software Engineering Workflow",
    category: "Generative AI",
    categories: ["Generative AI", "Backend", "AI/ML"],
    timeline: "Dec 2026",
    description:
      "A LangGraph-powered multi-agent engineering backend that orchestrates specialized Planner, Architect, Developer, and Reviewer agents with workspace and static-check tooling via FastAPI and Google GenAI.",
    problem:
      "Single-prompt code generation struggles with non-trivial software tasks because planning, architecture design, implementation, and static review get collapsed into one unverified generation step.",
    whyBuilt:
      "Built to explore structured agentic engineering—decomposing software delivery into explicit graph states, typed schemas, role-specific agents, and automated static verification.",
    solution:
      "Engineered a modular FastAPI + LangGraph backend featuring distinct Planner, Architect, Developer, and Reviewer agents backed by Google GenAI, Pydantic state validation, Tenacity retry policies, workspace isolation, and static-check tools.",
    contribution:
      "Designed and implemented the agent graph workflow, typed state and API schemas, individual role-based agents, workspace and static-check tooling, and FastAPI service layer.",
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Gemini API",
      "Generative AI",
      "LLM Integration",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "LangGraph",
        reason:
          "Enables explicit stateful transitions between Planner, Architect, Developer, and Reviewer nodes instead of brittle linear prompt chains.",
      },
      {
        tech: "FastAPI",
        reason:
          "Provides typed request/response validation and clean REST endpoints to trigger and monitor multi-agent runs.",
      },
      {
        tech: "Gemini API",
        reason:
          "Powers specialized agent reasoning and structured code generation using the Google GenAI SDK with Tenacity retries.",
      },
    ],
    challenges: [
      "Designing typed shared graph state so handoffs between Planner, Architect, Developer, and Reviewer remain predictable.",
      "Integrating automated static checks and safe workspace operations inside an agent execution loop.",
      "Handling transient LLM API failures cleanly using retry/backoff strategies.",
    ],
    learnings: [
      "Separating planning, coding, and review into distinct stateful roles significantly improves debuggability over monolithic prompts.",
      "Explicit schema validation between agent steps prevents cascading downstream hallucinations.",
    ],
    githubUrl: "https://github.com/adhil143/Devcrew_ai",
    screenshots: [],
    architectureNodes: [
      { label: "Planner Agent", detail: "Breaks user goals into structured task steps" },
      { label: "Architect Agent", detail: "Defines component boundaries & file plan" },
      { label: "Developer Agent", detail: "Writes code inside isolated workspace tool" },
      { label: "Reviewer & Checks", detail: "Runs static checks & quality verification" },
    ],
    featured: true,
  },
  {
    slug: "ultron",
    title: "ULTRON",
    subtitle: "Personal Voice AI Assistant PWA",
    category: "Generative AI",
    categories: ["Generative AI", "Full-Stack", "AI/ML"],
    timeline: "Dec 2026",
    description:
      "A futuristic Progressive Web App voice AI assistant built with Next.js, TypeScript, Gemini 2.5 Flash, ElevenLabs voice synthesis, and Google Calendar & YouTube integrations.",
    problem:
      "Everyday personal AI assistants often feel disconnected from live workflows like scheduling or media actions, lacking responsive voice-first interaction inside a sleek web experience.",
    whyBuilt:
      "Built as a fast, installable PWA to combine low-latency Gemini reasoning, natural ElevenLabs speech output, and practical personal productivity integrations.",
    solution:
      "Developed a Next.js App Router + TypeScript + Tailwind CSS Progressive Web App integrating Google GenAI (Gemini 2.5 Flash) for conversational intelligence, ElevenLabs for natural voice synthesis, and integrations for Google Calendar and YouTube.",
    contribution:
      "Designed and deployed the full-stack Next.js PWA end-to-end including UI/UX, Gemini API orchestration, voice interaction pipeline, external tool integrations, and Vercel deployment.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Gemini API",
      "ElevenLabs",
      "Generative AI",
      "LLM Integration",
    ],
    techRationale: [
      {
        tech: "Next.js",
        reason:
          "Unifies the responsive PWA frontend and secure server-side API routes for LLM and voice keys inside one TypeScript codebase.",
      },
      {
        tech: "Gemini API",
        reason:
          "Gemini 2.5 Flash offers fast conversational response latency well suited for live voice-assistant turns.",
      },
      {
        tech: "ElevenLabs",
        reason:
          "Produces natural, expressive speech synthesis that elevates the voice-first UX over robotic browser TTS.",
      },
    ],
    challenges: [
      "Keeping voice turnaround latency low across speech capture, LLM generation, and ElevenLabs audio playback.",
      "Securing third-party API keys cleanly behind server routes while maintaining responsive client state.",
      "Making the assistant feel reliable and polished as an installable PWA across desktop and mobile viewports.",
    ],
    learnings: [
      "Voice interfaces require far tighter latency budgets and clearer listening/thinking/speaking states than text chat.",
      "Pairing fast foundation models with clean tool integrations turns chat into an actionable assistant.",
    ],
    results: [
      "Deployed live on Vercel at ultron-bay-seven.vercel.app.",
    ],
    githubUrl: "https://github.com/adhil143/ultron",
    liveUrl: "https://ultron-bay-seven.vercel.app",
    screenshots: [],
    architectureNodes: [
      { label: "Voice PWA UI", detail: "Next.js + Tailwind installable interface" },
      { label: "Gemini 2.5 Flash", detail: "Low-latency intent & response reasoning" },
      { label: "Tool Integrations", detail: "Google Calendar & YouTube workflows" },
      { label: "ElevenLabs Audio", detail: "Expressive real-time voice synthesis" },
    ],
    featured: true,
  },
  {
    slug: "foresight-3d",
    title: "ForenSight 3D",
    subtitle: "AI-Driven Forensic Investigation & 3D Reconstruction",
    category: "AI/ML",
    categories: ["AI/ML", "Research", "Full-Stack"],
    timeline: "Sep 2026",
    description:
      "A digital forensics platform combining OpenCV preprocessing, YOLOv8 evidence detection, Open3D photogrammetry, and interactive Three.js / Streamlit 3D scene visualization, containerized with Docker.",
    problem:
      "Conventional 2D crime-scene photographs flatten spatial relationships between evidence items, making metric measurements, reconstruction, and courtroom storytelling difficult.",
    whyBuilt:
      "Inspired by the IEEE NGISE 2025 paper on AI-driven forensic reconstruction, I built ForenSight 3D to combine computer vision, object detection, and interactive WebGL 3D rendering into one reproducible platform.",
    solution:
      "Engineered a Python pipeline featuring Gaussian/median cleansing, CLAHE contrast boosting, Watershed segmentation, YOLOv8 object detection, Structure-from-Motion 3D point-cloud and mesh reconstruction (Open3D), and an interactive Streamlit + Three.js viewer packaged with Docker.",
    contribution:
      "Implemented the preprocessing pipeline, YOLOv8 detection integration, 3D reconstruction modules, Streamlit + Three.js visualization interface, and Docker deployment configuration.",
    technologies: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Open3D",
      "Three.js",
      "Streamlit",
      "Docker",
      "Machine Learning",
    ],
    techRationale: [
      {
        tech: "YOLOv8",
        reason:
          "Fast, accurate object detection well suited to identifying physical evidence classes across forensic scene frames.",
      },
      {
        tech: "OpenCV",
        reason:
          "Provides reliable filtering, CLAHE contrast enhancement, and Watershed segmentation preprocessing before detection.",
      },
      {
        tech: "Open3D",
        reason:
          "Handles dense 3D point cloud (.ply) and surface mesh (.obj) reconstruction workflows directly in Python.",
      },
      {
        tech: "Docker",
        reason:
          "Packages complex computer vision and 3D geometry dependencies consistently across environments.",
      },
    ],
    challenges: [
      "Coordinating heavy computer-vision and 3D geometry dependencies reliably inside reproducible Docker builds.",
      "Mapping 2D detection coordinates accurately into 3D reconstructed world space for spatial inspection.",
      "Keeping interactive WebGL scene rendering smooth inside a Streamlit web wrapper.",
    ],
    learnings: [
      "Image preprocessing (contrast enhancement and denoising) meaningfully impacts downstream detection robustness in low-light scenes.",
      "Containerization is critical for reproducible computer-vision and 3D-reconstruction projects.",
    ],
    githubUrl: "https://github.com/adhil143/ForenSight-3D",
    screenshots: [],
    architectureNodes: [
      { label: "CV Preprocessing", detail: "Denoising, CLAHE & Watershed segmentation" },
      { label: "YOLOv8 Detection", detail: "Automated forensic evidence classification" },
      { label: "3D Reconstruction", detail: "Open3D point clouds & metric pinning" },
      { label: "Interactive Viewer", detail: "Streamlit + Three.js WebGL inspection" },
    ],
    featured: true,
  },
  {
    slug: "askdb",
    title: "AskDB",
    subtitle: "Autonomous Natural Language to SQL Engine",
    category: "Generative AI",
    categories: ["Generative AI", "Backend", "Full-Stack", "AI/ML"],
    timeline: "Dec 2025 – May 2026",
    description:
      "An intelligent database assistant that converts plain-English questions into validated SQL using LangChain LCEL and ChromaDB schema retrieval, cutting LLM token usage by 40% with under 1.2s query latency.",
    problem:
      "Non-technical stakeholders and analysts frequently depend on engineers to write complex multi-table SQL queries, while naive Text-to-SQL prompts bloat token usage on large schemas and risk executing invalid or destructive queries.",
    whyBuilt:
      "I wanted to move beyond basic chatbot wrappers and engineer a reliable, schema-aware database assistant with measurable token savings, read-safety guardrails, and automatic error recovery.",
    solution:
      "Engineered a full-stack NL-to-SQL pipeline combining LangChain LCEL with ChromaDB RAG for semantic schema retrieval, a destructive-SQL safety gate, a self-healing execution loop that feeds SQL errors back to the LLM for correction, and dynamic chart visualization of query results.",
    contribution:
      "Architected and implemented the semantic schema indexing and ChromaDB retrieval layer, the LangChain LCEL SQL synthesis chain, self-healing retry loop, FastAPI backend endpoints, and the interactive React analytics interface.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "LangChain",
      "ChromaDB",
      "RAG",
      "SQL",
      "PostgreSQL",
      "Generative AI",
      "LLM Integration",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "ChromaDB",
        reason:
          "Retrieves only relevant table and column schemas per question instead of stuffing the entire database DDL into every LLM prompt.",
      },
      {
        tech: "LangChain",
        reason:
          "LCEL provides composable, deterministic prompt-to-SQL-to-validation chains that are easy to inspect and test.",
      },
      {
        tech: "FastAPI",
        reason:
          "Low-overhead async Python backend ideal for coordinating vector search, LLM calls, and SQL execution.",
      },
      {
        tech: "React",
        reason:
          "Powers interactive query history, tabular inspection, and dynamic chart rendering for query outputs.",
      },
    ],
    challenges: [
      "Balancing retrieved schema recall vs. precision so multi-table JOINs still receive foreign-key context without inflating token cost.",
      "Handling malformed or hallucinated column names safely without exposing write/destructive SQL mutations to live databases.",
      "Designing the self-healing retry loop so error feedback converges cleanly within bounded attempts rather than looping endlessly.",
    ],
    learnings: [
      "Schema grounding and vector metadata design matter more than switching to larger LLMs for Text-to-SQL reliability.",
      "Deterministic validation and structured execution loops turn probabilistic LLM outputs into predictable backend workflows.",
      "Measuring token usage and latency early surfaces clear architectural wins from RAG filtering.",
    ],
    results: [
      "Reduced LLM token consumption by 40% via ChromaDB schema retrieval.",
      "Achieved under 1.2 seconds query latency on tested relational workloads.",
      "Improved first-pass query success rate through the self-healing SQL execution loop.",
    ],
    githubUrl: "https://github.com/adhil143/AskDB",
    screenshots: [
      {
        src: "/images/projects/askdb-dashboard.png",
        alt: "AskDB dashboard interface for natural language querying",
        caption: "AskDB workspace overview and schema exploration",
      },
      {
        src: "/images/projects/askdb-query.png",
        alt: "AskDB generated SQL and structured query output",
        caption: "Natural language question translated into validated SQL results",
      },
    ],
    architectureNodes: [
      { label: "NL Intent Parser", detail: "User question embedded for schema lookup" },
      { label: "ChromaDB Retrieval", detail: "Relevant tables & foreign-key context" },
      { label: "LangChain LCEL", detail: "SQL synthesis & read-only safety checks" },
      { label: "Self-Healing Loop", detail: "Validate, repair errors & render charts" },
    ],
    featured: true,
  },
  {
    slug: "tutortalk",
    title: "TutorTalk",
    subtitle: "Multi-Notebook AI Study Assistant",
    category: "Generative AI",
    categories: ["Generative AI", "Full-Stack", "AI/ML"],
    description:
      "An AI-powered learning platform where users organize PDFs into notebooks, scope RAG context with source toggles, and learn through grounded chat, KaTeX math, Mermaid diagrams, flashcards, and quizzes.",
    problem:
      "Students and researchers work across scattered PDF lecture notes and textbooks, making it slow to synthesize concepts, locate specific explanations, or test comprehension with structured study aids.",
    whyBuilt:
      "Generic AI chats often hallucinate beyond a syllabus or mix unrelated topics. I built TutorTalk so learners can explicitly scope which uploaded PDFs ground each study session.",
    solution:
      "Built a multi-notebook study workspace where learners upload PDFs into categorized notebooks, toggle active sources to control Retrieval-Augmented Generation context, and interact with a Gemini-backed tutor supporting Markdown, KaTeX math rendering, Mermaid diagrams, flashcards, and practice quizzes.",
    contribution:
      "Designed and implemented the end-to-end architecture including multi-notebook workspace management, PDF ingestion and source-toggle scoping, Gemini-backed tutor prompting, and interactive study outputs.",
    technologies: [
      "Python",
      "Gemini API",
      "RAG",
      "Generative AI",
      "LLM Integration",
      "Prompt Engineering",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "Gemini API",
        reason:
          "Strong long-context reasoning and structured Markdown output for synthesizing dense PDF study notes into explanations, flashcards, and quizzes.",
      },
      {
        tech: "RAG",
        reason:
          "Grounds tutor answers in selected notebook documents so responses stay aligned with the learner's course material.",
      },
      {
        tech: "Prompt Engineering",
        reason:
          "Enforces clean formatting rules for KaTeX equations, Mermaid architecture diagrams, and structured flashcard JSON.",
      },
    ],
    challenges: [
      "Preserving accurate context boundaries when learners toggle multiple PDFs on and off within the same notebook.",
      "Formatting LLM responses consistently so KaTeX math expressions and Mermaid diagrams render cleanly without syntax breaks.",
      "Transforming passive long-form document Q&A into active recall workflows like flashcards and quizzes.",
    ],
    learnings: [
      "Explicit source-scoping controls give users much higher trust in RAG answers than invisible background retrieval.",
      "Structured prompting paired with clear output rendering transforms raw LLM text into a genuinely useful study workspace.",
    ],
    githubUrl: "https://github.com/adhil143/TutorTalk",
    screenshots: [
      {
        src: "/images/projects/tutortalk-workspace.png",
        alt: "TutorTalk interactive study workspace with PDF source toggles and AI tutor chat",
        caption: "Interactive multi-source study workspace with RAG context controls",
      },
      {
        src: "/images/projects/tutortalk-landing.png",
        alt: "TutorTalk landing interface",
        caption: "TutorTalk platform landing view",
      },
      {
        src: "/images/projects/tutortalk-flashcards.png",
        alt: "TutorTalk automated concept flashcards",
        caption: "Concept flashcards generated from uploaded study materials",
      },
    ],
    architectureNodes: [
      { label: "PDF Ingestion", detail: "Upload & parse study documents per notebook" },
      { label: "Source Toggle Layer", detail: "Granular selection of active RAG context" },
      { label: "Gemini Tutor Engine", detail: "Grounded replies with KaTeX & Mermaid" },
      { label: "Study Outputs", detail: "Interactive chat, flashcards & quizzes" },
    ],
    featured: true,
  },
  {
    slug: "nexthire-ai",
    title: "NextHire AI",
    subtitle: "AI Recruitment & Mock-Interview Preparation Platform",
    category: "Generative AI",
    categories: ["Generative AI", "Full-Stack", "Backend", "AI/ML"],
    timeline: "Dec 2025 – May 2026",
    description:
      "A full-stack career prep platform that scores resumes against job descriptions using the Gemini API and runs a live voice mock-interview engine evaluating 10+ speaking metrics including WPM and filler words.",
    problem:
      "Candidates struggle to see why their resumes miss ATS filters for specific job descriptions, and practicing interviews alone offers no objective feedback on pacing, filler words, or communication clarity.",
    whyBuilt:
      "Built alongside AskDB during my Pentagon Space internship to unify resume alignment analysis and real-time voice interview practice inside one data-driven workspace.",
    solution:
      "Engineered a React + FastAPI + PostgreSQL platform featuring Gemini-powered resume-to-JD ATS compatibility scoring and personalized learning paths, a Web Speech API live mock-interview engine scoring 10+ metrics (such as WPM and filler-word frequency), and a JWT-secured Recharts analytics dashboard.",
    contribution:
      "Built the end-to-end application including PostgreSQL schema modeling, FastAPI backend APIs with JWT auth, Gemini API integration for ATS gap analysis, real-time speech metric computation, and Recharts performance tracking.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Gemini API",
      "Generative AI",
      "Web Speech API",
      "Recharts",
      "JWT",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "Gemini API",
        reason:
          "Compares nuanced resume bullets against job description requirements to surface actionable skill gaps and tailored learning paths.",
      },
      {
        tech: "Web Speech API",
        reason:
          "Enables low-latency live browser transcription so speaking pace (WPM) and filler-word counts can be calculated immediately without heavy server audio pipelines.",
      },
      {
        tech: "PostgreSQL",
        reason:
          "Persists multi-session candidate profiles, ATS evaluations, and interview metric history for longitudinal progress tracking.",
      },
      {
        tech: "Recharts",
        reason:
          "Visualizes score progression, speaking pace, and category trends across repeated practice sessions.",
      },
    ],
    challenges: [
      "Structuring LLM prompts so resume ATS scores stay grounded in actual job-description overlap instead of arbitrary numbers.",
      "Processing live streaming browser speech transcripts reliably to calculate accurate words-per-minute and filler-word counts.",
      "Keeping session history protected and isolated per user with clean JWT authentication flows.",
    ],
    learnings: [
      "Combining deterministic metrics (WPM, filler frequency) with qualitative LLM feedback makes AI coaching far more actionable.",
      "Designing clean relational schemas early simplifies historical analytics dashboards later.",
    ],
    results: [
      "Delivered end-to-end as a functional, demo-ready product during the Pentagon Space internship.",
      "Scores 10+ live speaking metrics per mock-interview session including WPM and filler-word frequency.",
    ],
    githubUrl: "https://github.com/adhil143/nexthire_ai",
    screenshots: [],
    architectureNodes: [
      { label: "Resume & JD Intake", detail: "Parse candidate profile & target role specs" },
      { label: "Gemini ATS Engine", detail: "Compatibility scoring & learning paths" },
      { label: "Voice Mock Interview", detail: "Web Speech API tracks 10+ live metrics" },
      { label: "JWT Analytics UI", detail: "PostgreSQL history & Recharts trends" },
    ],
    featured: true,
  },
  {
    slug: "cardiovascular-disease-prediction",
    title: "Cardiovascular Disease Prediction",
    subtitle: "Explainable ML Clinical Decision Support System",
    category: "AI/ML",
    categories: ["AI/ML", "Backend", "Research"],
    description:
      "An explainable ML system for cardiovascular risk screening combining ensemble feature selection, XGBoost classification, per-patient SHAP attributions, and a Flask clinical decision support interface.",
    problem:
      "Black-box machine learning predictions are difficult for clinicians to trust in high-stakes cardiovascular screening without transparent feature attributions and structured clinical guardrails.",
    whyBuilt:
      "Accuracy alone isn't enough in healthcare ML. I built this system to explore how post-hoc explainability (SHAP) and clinical rule checks can make risk predictions transparent and auditable.",
    solution:
      "Developed an explainable clinical decision support application combining ensemble feature selection, an XGBoost classifier, per-patient SHAP feature attribution plots, clinical rule-engine advisories, and a Flask web interface with audit logging and PDF reporting.",
    contribution:
      "Built the preprocessing and ensemble feature selection training pipeline, integrated XGBoost with SHAP explainability outputs, and implemented the Flask clinical decision support web app with audit logging and PDF report generation.",
    technologies: [
      "Python",
      "Flask",
      "Scikit-learn",
      "XGBoost",
      "SHAP",
      "Plotly.js",
      "Machine Learning",
      "Pandas",
      "NumPy",
    ],
    techRationale: [
      {
        tech: "XGBoost",
        reason:
          "Strong predictive performance and calibration on structured tabular clinical records with mixed feature scales.",
      },
      {
        tech: "SHAP",
        reason:
          "Provides consistent local (per-patient) and global feature attributions so predictions can be interpreted rather than blindly accepted.",
      },
      {
        tech: "Plotly.js",
        reason:
          "Renders interactive browser-based risk and SHAP attribution charts color-coded for fast clinical inspection.",
      },
      {
        tech: "Flask",
        reason:
          "Lightweight Python server that integrates trained ML artifacts directly with HL7 FHIR mock queries, RBAC audit logging, and PDF export.",
      },
    ],
    challenges: [
      "Preventing data leakage between feature selection, scaling, and model evaluation splits on clinical datasets.",
      "Translating raw SHAP contribution vectors into readable per-patient explanations inside a web interface.",
      "Combining probabilistic ML outputs cleanly with deterministic clinical rule-engine advisories.",
    ],
    learnings: [
      "Model interpretability and audit trails are essential engineering requirements for high-stakes decision support software.",
      "Compact feature sets from ensemble selection reduce noise and simplify downstream explanations.",
    ],
    githubUrl: "https://github.com/adhil143/cvd_project",
    screenshots: [],
    architectureNodes: [
      { label: "Clinical Inputs", detail: "Patient observations & preprocessing scaler" },
      { label: "Feature Selection", detail: "Ensemble ranking for compact signal set" },
      { label: "XGBoost + SHAP", detail: "Risk probability with feature attributions" },
      { label: "Flask CDSS UI", detail: "Clinical advisories, audit log & PDF export" },
    ],
    featured: true,
  },
  {
    slug: "flood-and-landslide-prediction",
    title: "Flood and Landslide Prediction",
    subtitle: "IoT + Machine Learning Disaster Prediction System",
    category: "IoT",
    categories: ["IoT", "AI/ML", "Backend", "Research"],
    timeline: "Aug 2024 – Mar 2025",
    description:
      "A real-time predictive monitoring system combining ESP32 IoT sensor telemetry, Flask APIs, and a Random Forest classifier trained on 5,000+ samples achieving over 90% accuracy (presented at ICDIES-2026).",
    problem:
      "Sudden rainfall, soil saturation, and water-level surges in vulnerable regions require continuous local telemetry paired with automated risk classification to give communities timely early warning.",
    whyBuilt:
      "Static threshold alarms miss multi-factor interactions between rainfall, moisture, and terrain indicators. Combining low-cost ESP32 telemetry with a trained classifier enables smarter multi-class hazard monitoring.",
    solution:
      "Combined ESP32 microcontroller sensor acquisition with a Python and Flask backend running a Random Forest multi-class classifier trained on 5,000+ IoT sensor samples (>90% accuracy), co-authored and presented at the 7th International Conference on Digital Intelligence and Engineered Systems (ICDIES-2026).",
    contribution:
      "Designed the telemetry ingestion pipeline between ESP32 sensor nodes and the Flask server, trained and evaluated the Random Forest multi-class classifier, and built the real-time risk monitoring interface.",
    technologies: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Random Forest",
      "ESP32",
      "IoT",
      "Machine Learning",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "ESP32",
        reason:
          "Affordable Wi-Fi-enabled microcontroller well suited for continuous multi-sensor field telemetry payloads.",
      },
      {
        tech: "Random Forest",
        reason:
          "Handles non-linear interactions across environmental sensors robustly with strong multi-class accuracy and low inference latency.",
      },
      {
        tech: "Flask",
        reason:
          "Simple REST ingestion service to validate live sensor packets and invoke model inference in real time.",
      },
    ],
    challenges: [
      "Handling noisy or inconsistent sensor readings across environmental telemetry samples during training and ingestion.",
      "Designing a lightweight HTTP payload contract suitable for resource-constrained ESP32 microcontrollers.",
      "Structuring evaluation rigor suitable for peer-reviewed international conference presentation.",
    ],
    learnings: [
      "End-to-end IoT ML systems depend just as much on telemetry hygiene and payload validation as on classifier selection.",
      "Presenting work at an international conference sharpened how I communicate methodology, assumptions, and results.",
    ],
    results: [
      "Achieved over 90% classification accuracy on 5,000+ IoT sensor samples.",
      "Co-authored and presented at ICDIES-2026 (7th International Conference on Digital Intelligence and Engineered Systems).",
    ],
    screenshots: [],
    architectureNodes: [
      { label: "ESP32 Telemetry", detail: "Environmental sensor acquisition node" },
      { label: "Flask Ingestion API", detail: "Real-time payload validation & buffering" },
      { label: "Random Forest Model", detail: "Multi-class hazard risk classification" },
      { label: "Alert Dashboard", detail: "Risk status monitoring & early warnings" },
    ],
    featured: true,
  },
  {
    slug: "pq-zkvote",
    title: "PQ-ZKVote",
    subtitle: "Privacy-Preserving Electronic Voting Architecture",
    category: "Blockchain",
    categories: ["Blockchain", "Research"],
    description:
      "A research-oriented electronic voting architecture combining Ethereum smart contracts, Groth16 zk-SNARKs, and post-quantum cryptographic design considerations for ballot secrecy and verifiability.",
    problem:
      "Electronic voting systems face a core tension between ballot secrecy, public verifiability of tally integrity, and long-term resilience against emerging cryptographic threats.",
    whyBuilt:
      "Explored as a research-driven architecture to understand how zero-knowledge proofs and immutable smart-contract commitments can satisfy both voter anonymity and auditability simultaneously.",
    solution:
      "Architected a privacy-preserving voting workflow leveraging Ethereum smart contracts for immutable ballot commitments, Groth16 zk-SNARKs to prove voter eligibility and ballot validity without revealing choices, and post-quantum cryptographic design considerations.",
    contribution:
      "Researched and designed the cryptographic protocol flow, authored Solidity smart contract verification logic, and structured the Groth16 zero-knowledge proof integration model.",
    technologies: [
      "Ethereum",
      "Solidity",
      "Groth16",
      "zk-SNARKs",
      "Blockchain",
      "Cryptography",
    ],
    techRationale: [
      {
        tech: "Groth16",
        reason:
          "Compact zk-SNARK proofs with efficient on-chain verification cost on Ethereum smart contracts.",
      },
      {
        tech: "Solidity",
        reason:
          "Enforces transparent, tamper-evident ballot commitment storage and proof verification without a centralized tally authority.",
      },
      {
        tech: "Ethereum",
        reason:
          "Mature smart-contract tooling and public auditability model for verifiable decentralized protocols.",
      },
    ],
    challenges: [
      "Balancing strict ballot anonymity with double-voting prevention through verifiable cryptographic commitments.",
      "Designing the conceptual architecture to remain mindful of post-quantum confidentiality risks.",
      "Keeping zero-knowledge proof workflows practical enough to verify on-chain.",
    ],
    learnings: [
      "Zero-knowledge cryptography lets systems prove correctness without exposing underlying sensitive data.",
      "Protocol security starts at threat-modeling assumptions before writing a single line of smart contract code.",
    ],
    screenshots: [],
    architectureNodes: [
      { label: "Voter Commitment", detail: "Anonymous identity & post-quantum design" },
      { label: "Groth16 zk-SNARK", detail: "Zero-knowledge eligibility & ballot proof" },
      { label: "Solidity Verifier", detail: "On-chain Ethereum smart contract check" },
      { label: "Verifiable Tally", detail: "Tamper-evident public auditability" },
    ],
    featured: false,
  },
  {
    slug: "spendwise-ai",
    title: "SpendWise AI",
    subtitle: "AI-Powered Expense Management Platform",
    category: "Full-Stack",
    categories: ["Full-Stack", "Backend", "Generative AI"],
    description:
      "A modern financial tracking and analytics application built with React, FastAPI, and SQL to organize transactions, monitor budgets, export CSV/PDF ledgers, and surface intelligent spending insights.",
    problem:
      "Manual spreadsheets and basic expense logs fail to highlight category drift, recurring overspend patterns, or actionable budget adjustments in time to improve monthly savings.",
    whyBuilt:
      "I wanted a clean, practical personal finance product that pairs structured relational ledgers with visual KPI tracking and automated AI-driven spending analysis.",
    solution:
      "Created a full-stack expense management platform with interactive KPI dashboards, category budget limit tracking, savings goals, CSV/PDF ledger exports, and an automated AI insights layer.",
    contribution:
      "Built the full-stack architecture spanning the React analytics UI, FastAPI endpoints, relational SQL data modeling, budget tracking rules, report exports, and AI spending insights.",
    technologies: [
      "React",
      "Python",
      "FastAPI",
      "SQL",
      "REST APIs",
      "Generative AI",
      "LLM Integration",
    ],
    techRationale: [
      {
        tech: "React",
        reason:
          "Delivers responsive KPI cards, interactive transaction filtering, and clean budget progress views.",
      },
      {
        tech: "FastAPI",
        reason:
          "Provides fast, typed REST endpoints for CRUD ledger operations, aggregations, and AI insight triggers.",
      },
      {
        tech: "SQL",
        reason:
          "Ensures transactional integrity for expense entries, category limits, and monthly rollup queries.",
      },
    ],
    challenges: [
      "Keeping aggregate category KPIs and budget progress indicators synchronized accurately after edits or deletions.",
      "Presenting AI-generated spending observations concisely so they complement charts rather than cluttering the dashboard.",
      "Generating clean CSV and PDF exports that mirror filtered ledger views.",
    ],
    learnings: [
      "Thoughtful data aggregation in SQL keeps frontend dashboards snappy and predictable.",
      "Small UX touches like goal progress bars and clean exports turn a CRUD tracker into an engaging product.",
    ],
    githubUrl: "https://github.com/adhil143/spendwise-ai",
    screenshots: [
      {
        src: "/images/projects/spendwise-dashboard.png",
        alt: "SpendWise AI interactive expense dashboard",
        caption: "Real-time KPI dashboard, category breakdowns, and budget progress",
      },
      {
        src: "/images/projects/spendwise-reports.png",
        alt: "SpendWise AI analytics and reporting view",
        caption: "Spending trends, analytics charts, and exportable reports",
      },
    ],
    architectureNodes: [
      { label: "React Analytics UI", detail: "Interactive KPIs, budgets & goal trackers" },
      { label: "FastAPI Layer", detail: "Validation, ledger filters & report exports" },
      { label: "SQL Persistence", detail: "Structured expenses, budgets & goals" },
      { label: "AI Insights Engine", detail: "Automated spending pattern analysis" },
    ],
    featured: true,
  },
  {
    slug: "ai-event-assistant",
    title: "AI Event Assistant",
    subtitle: "RAG-Memory Reminders & Telegram Automation",
    category: "Generative AI",
    categories: ["Generative AI", "Backend", "AI/ML"],
    timeline: "Apr 2026",
    description:
      "An automated event reminder system using local LLMs (Ollama / Llama 3), ChromaDB RAG memory, daily Python scheduling, and the Telegram Bot API to send personalized alerts and gift suggestions.",
    problem:
      "Standard calendar reminders only fire generic static alerts, lacking personal context about past preferences, relationships, or thoughtful gift ideas.",
    whyBuilt:
      "Built to combine local privacy-friendly LLM inference (Ollama) with vector-backed personal memory and hands-free Telegram automation.",
    solution:
      "Implemented a Python automation pipeline reading event data with Pandas, storing personal context inside ChromaDB for RAG retrieval, generating tailored reminder messages and gift suggestions with Ollama, and delivering daily alerts via the Telegram Bot API.",
    contribution:
      "Built the ChromaDB memory setup and retrieval layer, Ollama LLM integration, daily scheduler script, and Telegram bot notification delivery.",
    technologies: [
      "Python",
      "Ollama",
      "ChromaDB",
      "RAG",
      "Pandas",
      "Telegram Bot API",
      "Generative AI",
      "LLM Integration",
    ],
    techRationale: [
      {
        tech: "Ollama",
        reason:
          "Runs local open-weights models like Llama 3 so personal event notes and preferences remain private without cloud API costs.",
      },
      {
        tech: "ChromaDB",
        reason:
          "Stores event notes and preference history for fast semantic retrieval when composing personalized suggestions.",
      },
      {
        tech: "Telegram Bot API",
        reason:
          "Provides reliable, zero-frontend mobile delivery for scheduled daily reminder alerts.",
      },
    ],
    challenges: [
      "Prompting smaller local LLMs consistently so generated messages stay concise, warm, and grounded in retrieved notes.",
      "Designing a lightweight daily scheduler workflow with secure `.env` credential management.",
    ],
    learnings: [
      "Local LLM stacks make it practical to build privacy-preserving personal automation workflows.",
      "Small RAG memory indexes dramatically improve personalization quality even on compact datasets.",
    ],
    githubUrl: "https://github.com/adhil143/ai-event-assistant",
    screenshots: [],
    architectureNodes: [
      { label: "Event Store", detail: "CSV events loaded & parsed with Pandas" },
      { label: "ChromaDB Memory", detail: "RAG retrieval of personal preferences" },
      { label: "Ollama LLM", detail: "Local Llama 3 message & gift generation" },
      { label: "Telegram Delivery", detail: "Scheduled daily bot notifications" },
    ],
    featured: false,
  },
  {
    slug: "focusflow",
    title: "FocusFlow",
    subtitle: "Pomodoro Manager with Task Board & Analytics",
    category: "Full-Stack",
    categories: ["Full-Stack", "Backend", "AI/ML"],
    timeline: "Nov 2026",
    description:
      "A focused-work manager combining a Pomodoro timer, Kanban task board, distraction logging, Recharts analytics, and rule-based AI scheduling recommendations built with React, FastAPI, and SQLite.",
    problem:
      "Most timer apps track minutes in isolation without connecting completed focus sessions to task priorities, distraction patterns, or optimal focus hours.",
    whyBuilt:
      "Built as a practical zero-API-key productivity system that turns personal session logs into actionable focus-duration and task-prioritization recommendations.",
    solution:
      "Created a React (Vite) + Recharts frontend backed by a Python FastAPI + SQLite API featuring Kanban/list task views, Pomodoro break modes, distraction notes with 1–5 productivity ratings, and rule-based recommendations for session lengths and task ordering.",
    contribution:
      "Built the full-stack architecture spanning FastAPI REST routes, automatic SQLite initialization, task/session state management, analytics charts, and rule-based AI recommendation logic.",
    technologies: [
      "React",
      "JavaScript",
      "Recharts",
      "Python",
      "FastAPI",
      "SQLite",
      "REST APIs",
    ],
    techRationale: [
      {
        tech: "FastAPI",
        reason:
          "Fast, self-documented Python API powering task CRUD, session logging, and analytics aggregation.",
      },
      {
        tech: "SQLite",
        reason:
          "Zero-setup embedded relational storage so users can run the entire stack locally with zero external DB provisioning.",
      },
      {
        tech: "Recharts",
        reason:
          "Cleanly visualizes completed pomodoros, average session lengths, total focus time, and best focus hours.",
      },
    ],
    challenges: [
      "Modeling session-to-task links cleanly so distraction logs and focus streaks roll up accurately into charts.",
      "Designing deterministic rule-based recommendations that feel helpful without relying on paid LLM APIs.",
    ],
    learnings: [
      "Not every intelligent feature requires an LLM—transparent rule-based heuristics can be fast, reliable, and free to operate.",
    ],
    githubUrl: "https://github.com/adhil143/focusflow",
    screenshots: [],
    architectureNodes: [
      { label: "React Task UI", detail: "Kanban board, filters & Pomodoro timer" },
      { label: "FastAPI Service", detail: "REST endpoints & CORS-configured backend" },
      { label: "SQLite Database", detail: "Tasks, session logs & distraction ratings" },
      { label: "Insights Engine", detail: "Rule-based focus tips & Recharts analytics" },
    ],
    featured: false,
  },
  {
    slug: "face-recognition-attendance",
    title: "Face Recognition Attendance",
    subtitle: "Real-Time OpenCV Attendance System",
    category: "AI/ML",
    categories: ["AI/ML"],
    timeline: "Apr 2026",
    description:
      "A real-time computer-vision attendance system built with Python, OpenCV, and face-encoding matching, demonstrated live to department faculty.",
    problem:
      "Manual roll-call attendance consumes classroom time and introduces transcription errors across large groups.",
    whyBuilt:
      "Built as an applied computer-vision prototype to explore real-time face encoding extraction and matching on standard webcam hardware.",
    solution:
      "Implemented a Python + OpenCV + `face_recognition` script that encodes reference portraits from a known-faces directory and matches live video frames against stored facial fingerprints in real time.",
    contribution:
      "Built the face-encoding pipeline, matching loop, and live webcam demonstration presented to college department faculty.",
    technologies: ["Python", "OpenCV", "NumPy", "Machine Learning"],
    techRationale: [
      {
        tech: "OpenCV",
        reason:
          "Efficient real-time frame capture and visual bounding-box annotation directly on desktop webcams.",
      },
      {
        tech: "NumPy",
        reason:
          "Fast vectorized distance calculations across stored facial embedding encodings.",
      },
    ],
    challenges: [
      "Maintaining reliable detection and matching accuracy under varying classroom lighting angles.",
      "Optimizing per-frame processing so live video remained responsive during the faculty demo.",
    ],
    learnings: [
      "Embedding-based matching makes adding new identities straightforward without retraining a full classifier.",
    ],
    results: [
      "Demonstrated live to Computer Science department faculty.",
    ],
    githubUrl: "https://github.com/adhil143/face_recgn",
    screenshots: [],
    architectureNodes: [
      { label: "Known Faces DB", detail: "Reference portraits loaded at startup" },
      { label: "Face Encodings", detail: "Generate facial embedding vectors" },
      { label: "Live Frame Match", detail: "OpenCV stream compared via NumPy distances" },
      { label: "Attendance Output", detail: "Real-time identity labeling on stream" },
    ],
    featured: false,
  },
  {
    slug: "online-learning-platform",
    title: "Online Learning Platform",
    subtitle: "Java Spring Boot & React Full-Stack LMS",
    category: "Full-Stack",
    categories: ["Full-Stack", "Backend"],
    timeline: "May 2026",
    description:
      "A full-stack learning platform architecture pairing a Java 17 / Spring Boot 4 Maven backend with a modern TypeScript, React, and Vite frontend.",
    problem:
      "Building scalable educational web software requires clear separation between a strongly typed enterprise backend and a snappy modern client UI.",
    whyBuilt:
      "Explored to strengthen multi-language full-stack engineering skills beyond Python by combining Java Spring Boot with a TypeScript React frontend.",
    solution:
      "Structured a decoupled monorepo with a Maven-managed Spring Boot 4 (Java 17) backend service and a Vite + React + TypeScript frontend client.",
    contribution:
      "Scaffolded and integrated the decoupled Spring Boot backend and React TypeScript frontend workspace.",
    technologies: ["Java", "Spring Boot", "TypeScript", "React", "REST APIs"],
    techRationale: [
      {
        tech: "Spring Boot",
        reason:
          "Brings mature dependency injection, strong Java typing, and structured backend conventions.",
      },
      {
        tech: "TypeScript",
        reason:
          "Provides compile-time safety across React components and API response contracts.",
      },
    ],
    challenges: [
      "Aligning Maven/Java backend build tooling cleanly alongside a modern Node/Vite TypeScript frontend.",
    ],
    learnings: [
      "Decoupling API and UI projects cleanly makes switching backend ecosystems straightforward.",
    ],
    githubUrl: "https://github.com/adhil143/online-learning-platform",
    screenshots: [],
    architectureNodes: [
      { label: "React + TS UI", detail: "Vite frontend client workspace" },
      { label: "REST API Boundary", detail: "Typed JSON client-server contract" },
      { label: "Spring Boot 4", detail: "Java 17 Maven backend service" },
      { label: "Modular Build", detail: "Independent frontend & backend tooling" },
    ],
    featured: false,
  },
  {
    slug: "skycast-weather-app",
    title: "SkyCast Weather Dashboard",
    subtitle: "Interactive OpenWeatherMap & Leaflet Web App",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    timeline: "Jun 2026",
    description:
      "A glassmorphic weather dashboard integrating live OpenWeatherMap API data, an interactive Leaflet world map with street/satellite toggles, Chart.js 5-day trends, and an offline demo mode fallback.",
    problem:
      "Simple weather apps either show static text tables or break completely when users don't supply an API key.",
    whyBuilt:
      "Built and open-sourced to practice third-party REST API integration, coordinate-based map interactions, graceful fallbacks, and polished UI design.",
    solution:
      "Created a Vite-bundled HTML/CSS/JavaScript dashboard featuring an interactive Leaflet map, Chart.js 5-day temperature charts, a local API-key manager, toast notifications, and a dynamic demo fallback mode.",
    contribution:
      "Designed and implemented the UI, OpenWeatherMap fetch logic, Leaflet map integration, Chart.js visualizations, and fallback demo mode.",
    technologies: ["JavaScript", "HTML", "CSS", "REST APIs"],
    techRationale: [
      {
        tech: "JavaScript",
        reason:
          "Lightweight async ES6+ fetch orchestration with zero heavy frontend framework overhead.",
      },
      {
        tech: "REST APIs",
        reason:
          "Cleanly integrates live coordinate-based OpenWeatherMap forecasts with graceful fallback handling.",
      },
    ],
    challenges: [
      "Handling missing or invalid API keys gracefully so the dashboard remains interactive through Demo Mode.",
      "Synchronizing map coordinate clicks cleanly with chart updates and street/satellite layer switches.",
    ],
    learnings: [
      "Designing fallback/demo modes makes open-source API-backed apps immediately testable for reviewers.",
    ],
    githubUrl: "https://github.com/adhil143/weather-app",
    screenshots: [],
    architectureNodes: [
      { label: "Leaflet Map UI", detail: "Click coordinates · street & satellite layers" },
      { label: "OpenWeather API", detail: "Live async forecast & condition fetches" },
      { label: "Demo Fallback", detail: "Graceful simulated mode without API key" },
      { label: "Chart.js Trends", detail: "5-day temperature curve & toast alerts" },
    ],
    featured: false,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "pentagon-space",
    role: "Software Development Intern",
    company: "Pentagon Space",
    period: "January 2026 – November 2026",
    status: "Internship · Bengaluru",
    summary:
      "Completed 250+ hours of structured training in Python full-stack architecture, REST API design, and relational database modeling, applying concepts directly to production-style AI and web applications.",
    responsibilities: [
      "Completed 250+ hours of structured training in Python full-stack architecture, REST API design, and relational database modeling.",
      "Engineered and deployed AskDB and NextHire AI end-to-end, integrating FastAPI backends with PostgreSQL databases and third-party LLM APIs.",
      "Debugged and optimized database schemas and SQL queries across both projects, reducing query failures and improving response reliability through iterative SDLC testing.",
    ],
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "REST APIs", "LLM Integration"],
    outcomes: [
      "Delivered 2 functional, demo-ready full-stack AI applications end-to-end from schema modeling to frontend analytics.",
      "Strengthened query debugging, schema optimization, and SDLC testing practices.",
    ],
    relatedProjectSlugs: ["askdb", "nexthire-ai"],
  },
  {
    id: "flyrank-ai",
    role: "Machine Learning Intern",
    company: "Flyrank AI",
    period: "Machine Learning Internship",
    status: "Internship",
    summary:
      "Applied machine learning internship focused on data preparation, predictive modeling, evaluation workflows, and integrating ML logic into practical software pipelines.",
    responsibilities: [
      "Cleaned, explored, and engineered features from structured datasets for supervised machine learning tasks.",
      "Trained, evaluated, and compared ML models using Python and Scikit-learn workflows.",
      "Collaborated on turning model experimentation into reproducible scripts and interpretable outputs.",
    ],
    technologies: ["Python", "Machine Learning", "Scikit-learn", "XGBoost", "SQL"],
    outcomes: [
      "Built practical intuition for feature engineering, cross-validation, and model evaluation trade-offs.",
      "Learned how to bridge experimental ML notebooks with clean, maintainable application code.",
    ],
  },
];

export const RESEARCH_PAPERS: ResearchItem[] = [
  {
    id: "icdies-2026-flood-landslide",
    title: "Flood and Landslide Prediction Using Machine Learning and IoT",
    domain: "IoT Telemetry & Applied Machine Learning",
    venue: "ICDIES-2026",
    summary:
      "Presents a real-time disaster prediction system combining ESP32 environmental sensor data with a Random Forest multi-class classifier trained on 5,000+ IoT sensor samples, achieving over 90% classification accuracy.",
    methodology: [
      "Collected and preprocessed 5,000+ environmental IoT sensor samples spanning rainfall and terrain hazard indicators.",
      "Trained and evaluated a multi-class Random Forest classifier for early-warning hazard categorization (>90% accuracy).",
      "Integrated ESP32 telemetry nodes with a Flask backend service for continuous real-time risk classification.",
    ],
    keywords: ["Random Forest", "IoT", "ESP32", "Disaster Prediction", "Multi-Class Classification"],
    publicationStatus:
      "Co-authored and presented at the 7th International Conference on Digital Intelligence and Engineered Systems (ICDIES-2026).",
    relatedProjectSlug: "flood-and-landslide-prediction",
  },
  {
    id: "cvd-xai-research",
    title:
      "Cardiovascular Disease Prediction using Machine Learning and Explainable AI",
    domain: "Healthcare ML & Explainable AI (XAI)",
    summary:
      "Investigates accurate cardiovascular risk screening by combining ensemble feature selection with gradient-boosted classification (XGBoost) and post-hoc SHAP explainability so clinical predictions remain transparent and interpretable.",
    methodology: [
      "Clinical dataset preprocessing, feature scaling, and ensemble feature selection to isolate high-signal clinical attributes.",
      "Supervised classification using XGBoost tuned for clinical screening reliability.",
      "Local and global feature attribution via SHAP values surfaced inside a Flask-based clinical decision support interface.",
    ],
    keywords: [
      "Explainable AI",
      "XGBoost",
      "SHAP",
      "Ensemble Feature Selection",
      "Clinical Decision Support",
    ],
    publicationStatus: "Capstone / Applied Research Project",
    relatedProjectSlug: "cardiovascular-disease-prediction",
  },
  {
    id: "pq-zkvote-research",
    title:
      "PQ-ZKVote: Privacy-Preserving Electronic Voting Using Blockchain and Zero-Knowledge Proofs",
    domain: "Applied Cryptography & Decentralized Systems",
    summary:
      "Explores a verifiable electronic voting architecture that preserves voter privacy through Groth16 zk-SNARKs while recording tamper-evident ballot proofs on Ethereum smart contracts and incorporating post-quantum cryptographic concepts.",
    methodology: [
      "Zero-knowledge proof circuit design (Groth16 zk-SNARKs) to verify voter eligibility and ballot validity without exposing vote choices.",
      "Smart contract verification and immutable commitment storage on Ethereum using Solidity.",
      "Architectural analysis of post-quantum cryptographic primitives for long-term ballot confidentiality.",
    ],
    keywords: [
      "Zero-Knowledge Proofs",
      "Groth16",
      "zk-SNARKs",
      "Ethereum",
      "Solidity",
      "Post-Quantum Cryptography",
    ],
    publicationStatus: "Research-Oriented Architecture",
    relatedProjectSlug: "pq-zkvote",
  },
];

/** Normalizes a technology label for case-insensitive matching across skills and projects */
function normalizeTech(value: string): string {
  return value.trim().toLowerCase().replace(/\.js$/i, "");
}

/** Returns all projects that actually use the specified skill name (or alias) */
export function getProjectsForSkill(skillName: string, aliases: string[] = []): ProjectItem[] {
  const targets = new Set([skillName, ...aliases].map(normalizeTech));
  return PROJECTS.filter((project) =>
    project.technologies.some((tech) => targets.has(normalizeTech(tech)))
  );
}

/** Returns unique technologies used across projects, sorted by usage frequency then name */
export function getProjectTechnologies(): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const project of PROJECTS) {
    for (const tech of project.technologies) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
