import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outDir = path.join(process.cwd(), "public", "resume");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "Adhil_Resume.pdf");

const doc = new PDFDocument({
  size: "A4",
  margin: 44,
  info: {
    Title: "Adhil - AI/ML Engineer & Software Developer Resume",
    Author: "Adhil",
    Subject: "Resume - AI/ML Engineer | Software Developer | Full-Stack Developer",
  },
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

const DEEP = "#051F20";
const DARK = "#0B2B26";
const EMERALD = "#235347";
const MUTED = "#2E4F46";

function sectionHeader(title) {
  doc.moveDown(0.55);
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor(EMERALD)
    .text(title.toUpperCase(), { characterSpacing: 1.1 });
  const y = doc.y + 2;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.8)
    .strokeColor("#8EB69B")
    .stroke();
  doc.moveDown(0.45);
}

// Header
doc.font("Helvetica-Bold").fontSize(22).fillColor(DEEP).text("ADHIL");
doc
  .font("Helvetica-Bold")
  .fontSize(10.5)
  .fillColor(EMERALD)
  .text("AI/ML Engineer  |  Software Developer  |  Full-Stack Developer");
doc.moveDown(0.25);
doc
  .font("Helvetica")
  .fontSize(9.2)
  .fillColor(MUTED)
  .text(
    "Bengaluru, India   •   adhilshroff@gmail.com   •   github.com/adhil143   •   linkedin.com/in/adhil11"
  );

// Summary
sectionHeader("Summary");
doc
  .font("Helvetica")
  .fontSize(9.5)
  .fillColor(DARK)
  .text(
    "Computer Science graduate passionate about building intelligent systems and meaningful software at the intersection of Artificial Intelligence, Machine Learning, Generative AI, and Full-Stack Development. Focused on turning complex problems into practical, end-to-end products combining intelligence with clean user experiences.",
    { lineGap: 2.2 }
  );

// Education
sectionHeader("Education");
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(DEEP)
  .text("B.E. Computer Science and Engineering — RR Institute of Technology, Bengaluru");
doc
  .font("Helvetica")
  .fontSize(9.3)
  .fillColor(MUTED)
  .text("Graduated: 2026   •   CGPA: 8.5 / 10");

// Experience
sectionHeader("Experience");
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(DEEP)
  .text("Software Development Intern — Pentagon Space");
doc
  .font("Helvetica-Oblique")
  .fontSize(9)
  .fillColor(MUTED)
  .text("January 2026 – November 2026");
doc
  .font("Helvetica")
  .fontSize(9.2)
  .fillColor(DARK)
  .text(
    "• Built and maintained full-stack application modules spanning backend APIs, SQL schemas, and responsive frontend views.\n• Collaborated with Git workflows and API testing tools to deliver reliable, modular software features.",
    { lineGap: 1.8 }
  );

doc.moveDown(0.4);
doc
  .font("Helvetica-Bold")
  .fontSize(10)
  .fillColor(DEEP)
  .text("Machine Learning Intern — Flyrank AI");
doc
  .font("Helvetica")
  .fontSize(9.2)
  .fillColor(DARK)
  .text(
    "• Prepared structured datasets, engineered features, and evaluated supervised ML pipelines using Python and Scikit-learn.\n• Translated experimental modeling workflows into reproducible scripts and interpretable outputs.",
    { lineGap: 1.8 }
  );

// Projects
sectionHeader("Selected Projects");
const projects = [
  [
    "TutorTalk — Multi-Notebook AI Study Assistant (Python, AI, RAG, LLMs, Web Development)",
    "AI-powered learning platform enabling users to organize PDFs into notebooks, toggle RAG context, and interact with an AI tutor. (github.com/adhil143/TutorTalk)",
  ],
  [
    "AskDB — Autonomous Natural Language to SQL Engine (Python, LangChain, ChromaDB, RAG, SQL)",
    "Converts natural language questions into validated SQL using LangChain LCEL and ChromaDB schema retrieval with a self-healing execution loop. (github.com/adhil143/AskDB)",
  ],
  [
    "Cardiovascular Disease Prediction — Clinical Decision Support System (Python, Flask, XGBoost, SHAP)",
    "ML clinical screening system integrating ensemble feature selection, XGBoost risk classification, and SHAP explainability inside a Flask UI. (github.com/adhil143/cvd_project)",
  ],
  [
    "Flood & Landslide Prediction — IoT + ML Disaster Prediction System (Python, Flask, Random Forest, ESP32)",
    "Predictive hazard monitoring combining ESP32 sensor telemetry with a Flask backend and Random Forest risk classifier.",
  ],
  [
    "PQ-ZKVote — Privacy-Preserving Electronic Voting System (Blockchain, Ethereum, Solidity, Groth16, zk-SNARKs)",
    "Research-oriented voting architecture pairing Ethereum smart contracts, Groth16 zk-SNARKs, and post-quantum cryptographic concepts.",
  ],
  [
    "SpendWise AI — AI-Powered Expense Management Platform (React, Python, FastAPI, SQL, AI)",
    "Personal finance platform organizing transactions, interactive analytics, budget limits, and intelligent spending insights. (github.com/adhil143/spendwise-ai)",
  ],
];

for (const [title, desc] of projects) {
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(DEEP).text(title);
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(DARK)
    .text(desc, { lineGap: 1.5 });
  doc.moveDown(0.28);
}

// Technical Skills
sectionHeader("Technical Skills");
const skills = [
  ["Programming Languages:", "Python, Java, C, C++"],
  ["Frontend Development:", "HTML, CSS, JavaScript, React, Next.js, Tailwind CSS"],
  ["Backend Development:", "FastAPI, Flask, REST APIs, SQL"],
  [
    "AI / Machine Learning:",
    "Machine Learning, Scikit-learn, XGBoost, Generative AI, LangChain, RAG, LLM Integration, Prompt Engineering",
  ],
  ["Databases & Tools:", "MySQL, PostgreSQL, SQLite, Git, GitHub, VS Code, Postman"],
];

for (const [cat, list] of skills) {
  doc
    .font("Helvetica-Bold")
    .fontSize(9.1)
    .fillColor(DEEP)
    .text(`${cat} `, { continued: true })
    .font("Helvetica")
    .fillColor(DARK)
    .text(list);
}

doc.end();

stream.on("finish", () => {
  console.log("Generated:", outFile);
});

