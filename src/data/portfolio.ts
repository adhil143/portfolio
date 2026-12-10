export type ProjectCategory =
  | "All"
  | "Generative AI & RAG"
  | "Machine Learning & IoT"
  | "Full-Stack & Systems"
  | "Blockchain & Security";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  architectureNodes: {
    label: string;
    detail: string;
  }[];
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  items: {
    name: string;
    tag: string;
  }[];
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
  certificateNote?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  domain: string;
  summary: string;
  methodology: string[];
  keywords: string[];
  publicationStatus: string;
  pdfUrl?: string;
  relatedProjectSlug: string;
}

export const PERSONAL_INFO = {
  name: "Adhil",
  title: "AI/ML Engineer | Software Developer | Full-Stack Developer",
  heroHeading: "Hi, I'm Adhil.",
  heroTagline: "Building Intelligent Systems. Engineering What's Next.",
  heroSupporting:
    "AI/ML Engineer and Software Developer passionate about Generative AI, intelligent automation, and building impactful digital products.",
  typingRoles: [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Generative AI Enthusiast",
    "Software Engineer",
  ],
  introduction:
    "I'm a Computer Science graduate passionate about building intelligent systems and meaningful software. I work at the intersection of Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack Development. I enjoy turning complex problems into practical solutions, experimenting with emerging technologies, and building products that combine intelligence with exceptional user experiences.",
  aboutHighlights: [
    {
      title: "AI & Software Engineering Core",
      description:
        "Grounded in Computer Science fundamentals with a focus on bridging classical ML pipelines, modern LLMs, and reliable software architecture.",
    },
    {
      title: "End-to-End Product Delivery",
      description:
        "From schema modeling and REST/FastAPI backends to responsive React & Next.js interfaces, I build complete, usable systems rather than isolated notebooks.",
    },
    {
      title: "RAG, LLMs & Intelligent Agents",
      description:
        "Hands-on engineering with Retrieval-Augmented Generation, ChromaDB vector retrieval, LangChain LCEL, structured prompting, and automated execution loops.",
    },
    {
      title: "Continuous Learning & Real-World Utility",
      description:
        "Driven by practical problem-solving—turning complex domains like clinical decision support, database querying, and finance into intuitive tools.",
    },
  ],
  education: {
    degree: "B.E. Computer Science and Engineering",
    institution: "RR Institute of Technology, Bengaluru",
    graduationYear: "2026",
    cgpa: "8.5/10",
    highlights: [
      "Core focus across Data Structures, Algorithms, Database Management Systems, Machine Learning, and Software Engineering.",
      "Completed applied capstone and research work in Explainable AI for healthcare and Privacy-Preserving Electronic Voting.",
    ],
  },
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
    description: "Core languages used across systems programming, ML pipelines, and web backends.",
    items: [
      { name: "Python", tag: "AI/ML & Backend" },
      { name: "Java", tag: "OOP & Systems" },
      { name: "C", tag: "Core Fundamentals" },
      { name: "C++", tag: "Algorithms & DSA" },
    ],
  },
  {
    id: "frontend",
    name: "Frontend Development",
    description: "Modern component-driven interfaces, responsive layouts, and interactive user experiences.",
    items: [
      { name: "HTML", tag: "Semantic Markup" },
      { name: "CSS", tag: "Responsive Layouts" },
      { name: "JavaScript", tag: "Interactive Web" },
      { name: "React", tag: "Component UI" },
      { name: "Next.js", tag: "App Router & SSR" },
      { name: "Tailwind CSS", tag: "Design Systems" },
    ],
  },
  {
    id: "backend",
    name: "Backend Development",
    description: "High-reliability APIs, business logic services, and relational data access layers.",
    items: [
      { name: "FastAPI", tag: "Async Python APIs" },
      { name: "Flask", tag: "ML & Web Services" },
      { name: "REST APIs", tag: "Service Architecture" },
      { name: "SQL", tag: "Relational Queries" },
    ],
  },
  {
    id: "aiml",
    name: "AI / Machine Learning",
    description: "Predictive modeling, retrieval pipelines, LLM orchestration, and explainable AI.",
    items: [
      { name: "Machine Learning", tag: "Supervised & Ensemble" },
      { name: "Scikit-learn", tag: "Pipelines & Metrics" },
      { name: "XGBoost", tag: "Gradient Boosting" },
      { name: "Generative AI", tag: "Applied Foundation Models" },
      { name: "LangChain", tag: "LCEL & Workflows" },
      { name: "RAG", tag: "Vector Retrieval" },
      { name: "LLM Integration", tag: "Structured Outputs" },
      { name: "Prompt Engineering", tag: "Context & Guardrails" },
    ],
  },
  {
    id: "databases",
    name: "Databases & Tools",
    description: "Relational storage engines, version control, and developer productivity workflows.",
    items: [
      { name: "MySQL", tag: "Relational DB" },
      { name: "PostgreSQL", tag: "Production SQL" },
      { name: "SQLite", tag: "Embedded Storage" },
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration & CI" },
      { name: "VS Code", tag: "Primary IDE" },
      { name: "Postman", tag: "API Testing" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "tutortalk",
    title: "TutorTalk",
    subtitle: "Multi-Notebook AI Study Assistant",
    category: "Generative AI & RAG",
    description:
      "An AI-powered learning platform that allows users to organize PDFs into notebooks, retrieve contextual information using RAG, and interact with an intelligent AI tutor.",
    problem:
      "Students and researchers work across scattered PDF lecture notes and textbooks, making it slow to synthesize concepts, locate specific explanations, or test comprehension with structured study aids.",
    solution:
      "Built a multi-notebook study workspace where learners upload PDFs into categorized notebooks, toggle active sources to scope Retrieval-Augmented Generation context, and chat with a structured AI tutor supporting Markdown, KaTeX math rendering, Mermaid diagrams, flashcards, and practice quizzes.",
    contribution:
      "Designed and implemented the end-to-end architecture including multi-notebook workspace management, PDF text extraction and source toggling for RAG context, Gemini-backed tutor interactions, and the interactive frontend study environment.",
    technologies: ["Python", "AI", "RAG", "LLMs", "Web Development"],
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
      { label: "LLM Tutor Engine", detail: "Grounded responses with KaTeX & Mermaid" },
      { label: "Study Outputs", detail: "Interactive chat, flashcards & quizzes" },
    ],
    featured: true,
  },
  {
    slug: "askdb",
    title: "AskDB",
    subtitle: "Autonomous Natural Language to SQL Engine",
    category: "Generative AI & RAG",
    description:
      "An intelligent database assistant that converts natural language questions into SQL queries using LangChain LCEL and ChromaDB-powered retrieval. Includes query validation and a self-healing execution loop.",
    problem:
      "Non-technical stakeholders and analysts frequently depend on engineers to write complex multi-table SQL queries, while naive Text-to-SQL prompts struggle with large schemas, hallucinations, and unsafe write operations.",
    solution:
      "Engineered an NL-to-SQL pipeline using LangChain LCEL and ChromaDB semantic schema retrieval so only relevant table context reaches the LLM, paired with safety validation blocking destructive queries and an execution-validation loop.",
    contribution:
      "Implemented the semantic schema retrieval workflow with ChromaDB, LangChain LCEL query synthesis, destructive-SQL safety guards, and the interactive query-to-results frontend experience.",
    technologies: ["Python", "LangChain", "ChromaDB", "RAG", "SQL", "AI"],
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
      { label: "ChromaDB Retrieval", detail: "Relevant tables & semantic descriptions" },
      { label: "LangChain LCEL", detail: "Deterministic SQL synthesis & safety check" },
      { label: "Self-Healing Loop", detail: "Validate, execute & return tabular insights" },
    ],
    featured: true,
  },
  {
    slug: "cardiovascular-disease-prediction",
    title: "Cardiovascular Disease Prediction",
    subtitle: "Machine Learning-Based Clinical Decision Support System",
    category: "Machine Learning & IoT",
    description:
      "An ML-powered system for cardiovascular risk prediction using ensemble feature selection, XGBoost, SHAP explainability, and a Flask-based clinical interface.",
    problem:
      "Black-box machine learning predictions are difficult for clinicians to trust in high-stakes cardiovascular screening without transparent feature attributions and structured clinical guardrails.",
    solution:
      "Developed an explainable clinical decision support application combining ensemble feature selection, an XGBoost classifier, per-patient SHAP feature attributions, clinical rule-engine advisories, and a Flask web interface with audit logging and PDF reporting.",
    contribution:
      "Built the data preprocessing and ensemble feature selection training pipeline, integrated XGBoost with SHAP explainability visualizations, and developed the Flask clinical interface.",
    technologies: [
      "Python",
      "Flask",
      "Scikit-learn",
      "XGBoost",
      "SHAP",
      "Machine Learning",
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
    subtitle: "IoT + Machine Learning-Based Disaster Prediction System",
    category: "Machine Learning & IoT",
    description:
      "A predictive monitoring system combining sensor inputs, ESP32, and machine learning to identify potential flood and landslide conditions.",
    problem:
      "Sudden rainfall, soil saturation, and water-level surges in vulnerable regions require continuous local telemetry paired with automated risk classification to give communities early warning.",
    solution:
      "Combined ESP32 microcontroller sensor acquisition with a Python and Flask backend running a Random Forest classifier to evaluate environmental telemetry and surface real-time flood and landslide risk alerts.",
    contribution:
      "Designed the telemetry ingestion pipeline between ESP32 sensor nodes and the Flask server, trained the Random Forest predictive model, and built the monitoring alert interface.",
    technologies: [
      "Python",
      "Flask",
      "Random Forest",
      "ESP32",
      "IoT",
      "Machine Learning",
    ],
    screenshots: [],
    architectureNodes: [
      { label: "ESP32 Telemetry", detail: "Environmental sensor acquisition node" },
      { label: "Flask Ingestion API", detail: "Real-time payload validation & buffering" },
      { label: "Random Forest Model", detail: "Multi-feature hazard classification" },
      { label: "Alert Dashboard", detail: "Risk status monitoring & early warnings" },
    ],
    featured: true,
  },
  {
    slug: "pq-zkvote",
    title: "PQ-ZKVote",
    subtitle: "Privacy-Preserving Electronic Voting System",
    category: "Blockchain & Security",
    description:
      "A research-oriented electronic voting architecture combining blockchain, zero-knowledge proofs, smart contracts, and post-quantum cryptographic concepts to improve election privacy and verifiability.",
    problem:
      "Electronic voting systems face a core tension between ballot secrecy, public verifiability of tally integrity, and long-term resilience against emerging cryptographic threats.",
    solution:
      "Architected a privacy-preserving voting workflow leveraging Ethereum smart contracts for immutable ballot commitments, Groth16 zk-SNARKs to prove voter eligibility and ballot validity without revealing choices, and post-quantum cryptographic design considerations.",
    contribution:
      "Researched and designed the cryptographic protocol flow, authored Solidity smart contract verification logic, and structured the Groth16 zero-knowledge proof integration model.",
    technologies: [
      "Blockchain",
      "Ethereum",
      "Solidity",
      "Groth16",
      "zk-SNARKs",
      "Cryptography",
    ],
    screenshots: [],
    architectureNodes: [
      { label: "Voter Commitment", detail: "Anonymous identity & post-quantum design" },
      { label: "Groth16 zk-SNARK", detail: "Zero-knowledge eligibility & ballot proof" },
      { label: "Solidity Verifier", detail: "On-chain Ethereum smart contract check" },
      { label: "Verifiable Tally", detail: "Tamper-evident public auditability" },
    ],
    featured: true,
  },
  {
    slug: "spendwise-ai",
    title: "SpendWise AI",
    subtitle: "AI-Powered Expense Management Platform",
    category: "Full-Stack & Systems",
    description:
      "A modern financial tracking and analytics application designed to organize transactions, visualize expenses, and provide intelligent spending insights.",
    problem:
      "Manual spreadsheets and basic expense logs fail to highlight category drift, recurring overspend patterns, or actionable budget adjustments in time to improve monthly savings.",
    solution:
      "Created a full-stack expense management platform with interactive KPI dashboards, category budget limit tracking, savings goals, CSV/PDF ledger exports, and an automated AI insights engine.",
    contribution:
      "Built the full-stack application architecture spanning the React analytics UI, Python API endpoints, relational SQL modeling, budget monitoring, and AI-driven spending insights.",
    technologies: ["React", "Python", "FastAPI", "SQL", "AI"],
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
      { label: "Python API Layer", detail: "Auth, ledger filters & validation" },
      { label: "SQL Persistence", detail: "Structured expenses, budgets & goals" },
      { label: "AI Insights Engine", detail: "Automated spending pattern analysis" },
    ],
    featured: true,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "pentagon-space",
    role: "Software Development Intern",
    company: "Pentagon Space",
    period: "January 2026 – November 2026",
    status: "Internship",
    summary:
      "Hands-on software engineering internship focused on building full-stack applications, strengthening backend logic, and applying structured software development practices.",
    responsibilities: [
      "Developed and maintained application modules across backend services, relational databases, and responsive user interfaces.",
      "Designed RESTful API workflows and clean data schemas while practicing debugging, testing, and Git-based collaboration.",
      "Translated feature requirements into modular, maintainable components with attention to code readability and reliability.",
    ],
    technologies: ["Python", "Java", "SQL", "REST APIs", "React", "Git"],
    outcomes: [
      "Strengthened end-to-end full-stack engineering discipline from data modeling to frontend integration.",
      "Improved problem decomposition, API testing with Postman, and production-oriented coding habits.",
    ],
    certificateNote: "Editable slot: add verified certificate ID or completion letter link when available.",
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
    certificateNote: "Editable slot: add internship dates and verified certificate link when available.",
  },
];

export const RESEARCH_PAPERS: ResearchItem[] = [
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
    keywords: ["Explainable AI", "XGBoost", "SHAP", "Ensemble Feature Selection", "Clinical Decision Support"],
    publicationStatus: "Capstone / Applied Research Project — PDF link ready to attach upon publication.",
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
    keywords: ["Zero-Knowledge Proofs", "Groth16", "zk-SNARKs", "Ethereum", "Solidity", "Post-Quantum Cryptography"],
    publicationStatus: "Research-Oriented Architecture — PDF link ready to attach upon publication.",
    relatedProjectSlug: "pq-zkvote",
  },
];

