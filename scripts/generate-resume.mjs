import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outDir = path.join(process.cwd(), "public", "resume");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "Adhil_Resume.pdf");

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: 28, bottom: 26, left: 36, right: 36 },
  info: {
    Title: "Adhil - Resume",
    Author: "Adhil",
    Subject: "AI/ML Engineer & Full-Stack Software Developer Resume",
  },
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

const PAGE_W = doc.page.width - doc.page.margins.left - doc.page.margins.right;
const LEFT = doc.page.margins.left;
const RIGHT = doc.page.width - doc.page.margins.right;

const NAVY = "#133A63";
const LINK_BLUE = "#1B5599";
const INK = "#111827";
const SUBTLE = "#374151";
const RULE = "#94A3B8";

function sectionHeading(title) {
  doc.moveDown(0.32);
  doc
    .font("Helvetica-Bold")
    .fontSize(9.5)
    .fillColor(NAVY)
    .text(title.toUpperCase(), LEFT, doc.y, { characterSpacing: 0.4 });
  const ruleY = doc.y + 1;
  doc
    .moveTo(LEFT, ruleY)
    .lineTo(RIGHT, ruleY)
    .lineWidth(0.75)
    .strokeColor(RULE)
    .stroke();
  doc.y = ruleY + 4;
}

function twoColRow(leftBold, rightText, subLine) {
  const rowY = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor(INK)
    .text(leftBold, LEFT, rowY, { width: PAGE_W - 115, continued: false });
  const afterLeftY = doc.y;
  doc
    .font("Helvetica-Oblique")
    .fontSize(8.5)
    .fillColor(SUBTLE)
    .text(rightText, LEFT, rowY, { width: PAGE_W, align: "right" });
  doc.y = Math.max(afterLeftY, doc.y);

  if (subLine) {
    doc
      .font("Helvetica-Oblique")
      .fontSize(8.2)
      .fillColor(SUBTLE)
      .text(subLine, LEFT, doc.y);
  }
}

function bulletItem(text) {
  const startY = doc.y;
  doc.font("Helvetica").fontSize(8.4).fillColor(INK).text("•", LEFT + 6, startY);
  doc
    .font("Helvetica")
    .fontSize(8.4)
    .fillColor(INK)
    .text(text, LEFT + 16, startY, {
      width: PAGE_W - 16,
      lineGap: 1.15,
    });
  doc.y += 1.2;
}

// Header
doc
  .font("Helvetica-Bold")
  .fontSize(19)
  .fillColor(INK)
  .text("ADHIL", LEFT, doc.page.margins.top, { width: PAGE_W, align: "center" });

doc.y += 2;
const contactParts = [
  { text: "Bengaluru, India  |  +91 8593879136  |  ", color: SUBTLE },
  {
    text: "adhilshroff@gmail.com",
    color: INK,
    link: "mailto:adhilshroff@gmail.com",
  },
  { text: "  |  ", color: SUBTLE },
  {
    text: "LinkedIn",
    color: LINK_BLUE,
    underline: true,
    link: "https://linkedin.com/in/adhil11",
  },
  { text: "  |  ", color: SUBTLE },
  {
    text: "GitHub",
    color: LINK_BLUE,
    underline: true,
    link: "https://github.com/adhil143",
  },
];

// Center contact line accurately
doc.font("Helvetica").fontSize(8.5);
const totalContactWidth = contactParts.reduce(
  (sum, part) => sum + doc.widthOfString(part.text),
  0
);
let cursorX = LEFT + (PAGE_W - totalContactWidth) / 2;
const contactY = doc.y;
for (const part of contactParts) {
  const w = doc.widthOfString(part.text);
  doc
    .fillColor(part.color)
    .text(part.text, cursorX, contactY, {
      lineBreak: false,
      underline: Boolean(part.underline),
      link: part.link,
    });
  cursorX += w;
}
doc.y = contactY + 11;

// SUMMARY
sectionHeading("Summary");
doc
  .font("Helvetica")
  .fontSize(8.5)
  .fillColor(INK)
  .text(
    "Computer Science graduate (CGPA 8.5) specializing in AI/ML and full-stack engineering with Python, FastAPI, React, and SQL. Built and shipped 4 production-style applications integrating LLMs (Gemini, LangChain), RAG pipelines, and computer vision, including a self-healing NL-to-SQL engine and an AI-driven ATS scoring platform. Published peer-reviewed ML research achieving 90%+ classification accuracy. Seeking AI/ML, SDE, or Python Developer internship roles to apply strong DSA fundamentals and end-to-end product-building experience.",
    LEFT,
    doc.y,
    { width: PAGE_W, lineGap: 1.3 }
  );

// TECHNICAL SKILLS
sectionHeading("Technical Skills");
const skillRows = [
  ["Languages:", "Python, SQL, TypeScript, JavaScript, HTML, CSS"],
  [
    "AI / ML:",
    "LLMs, LangChain, RAG, Prompt Engineering, NLP, Scikit-learn, Generative AI, Computer Vision (OpenCV)",
  ],
  [
    "Frameworks:",
    "FastAPI, React.js, Django, Flask, SQLAlchemy, Pandas, NumPy, Recharts",
  ],
  ["Databases:", "PostgreSQL, MySQL, SQLite, ChromaDB (Vector DB)"],
  [
    "Tools & Practices:",
    "Git/GitHub, REST APIs, JWT, Docker, Postman, SDLC, Agile, Unit Testing",
  ],
];

for (const [label, value] of skillRows) {
  doc
    .font("Helvetica-Bold")
    .fontSize(8.4)
    .fillColor(INK)
    .text(`${label} `, LEFT, doc.y, { continued: true })
    .font("Helvetica")
    .fillColor(INK)
    .text(value, { width: PAGE_W, lineGap: 1.1 });
  doc.y += 1.2;
}

// EXPERIENCE
sectionHeading("Experience");
twoColRow(
  "Pentagon Space — Software Development Intern",
  "Jan 2026 – Nov 2026",
  "Bengaluru, India"
);
doc.y += 2;
bulletItem(
  "Completed 250+ hours of structured training in Python full-stack architecture, REST API design, and relational database modeling, applying concepts directly to 2 production-style applications."
);
bulletItem(
  "Engineered and deployed AskDB and NextHire AI end-to-end, integrating FastAPI backends with PostgreSQL databases and third-party LLM APIs to deliver functional, demo-ready products."
);
bulletItem(
  "Debugged and optimized database schemas and SQL queries across both projects, reducing query failures and improving response reliability through iterative testing aligned with SDLC best practices."
);

// PROJECTS
sectionHeading("Projects");
twoColRow(
  "AskDB — AI-Powered Natural Language Database Assistant",
  "Dec 2025 – May 2026",
  "React, FastAPI, Python, LangChain, ChromaDB, SQL, LLMs"
);
doc.y += 2;
bulletItem(
  "Built a full-stack NL-to-SQL assistant enabling non-technical users to query relational databases in plain English, with dynamic chart-based result visualization."
);
bulletItem(
  "Architected a LangChain LCEL pipeline with ChromaDB RAG for context-aware schema retrieval, cutting LLM token consumption by 40% and query latency to under 1.2 seconds."
);
bulletItem(
  "Designed a self-healing SQL execution loop that automatically detects and corrects failed queries using LLM feedback, improving first-pass query success rate."
);

doc.y += 2;
twoColRow(
  "NextHire AI — AI Recruitment & Interview Preparation Platform",
  "Dec 2025 – May 2026",
  "React, FastAPI, PostgreSQL, Gemini API, Web Speech API, Recharts"
);
doc.y += 2;
bulletItem(
  "Developed a full-stack platform that evaluates resumes against job descriptions, generating ATS compatibility scores and personalized learning-path recommendations via the Gemini API."
);
bulletItem(
  "Built a real-time voice mock-interview engine using the Web Speech API, processing live speech to score 10+ metrics including WPM and filler-word frequency."
);
bulletItem(
  "Implemented a JWT-secured analytics dashboard with Recharts to visualize candidate performance trends across multiple interview sessions."
);

doc.y += 2;
twoColRow(
  "Flood and Landslide Prediction Using Machine Learning",
  "Aug 2024 – Mar 2025",
  "Python, Scikit-learn, Random Forest, IoT"
);
doc.y += 2;
bulletItem(
  "Trained a Random Forest multi-class classifier on 5,000+ IoT sensor samples for real-time disaster risk prediction, achieving over 90% accuracy."
);
bulletItem(
  "Co-authored and presented findings at the 7th International Conference on Digital Intelligence and Engineered Systems (ICDIES-2026)."
);

// ACHIEVEMENTS & CERTIFICATIONS
sectionHeading("Achievements & Certifications");
bulletItem(
  "Solved 50+ Data Structures & Algorithms problems on LeetCode and HackerRank, strengthening problem-solving speed for technical interviews."
);
bulletItem(
  "Designed and demoed a real-time face recognition attendance system using OpenCV, presented live to department faculty."
);
bulletItem(
  "Earned 4+ professional certifications in Advanced Python, Relational Database Design (SQL), and Generative AI."
);
bulletItem(
  "Built and open-sourced a weather forecasting web app consuming third-party REST APIs."
);

// EDUCATION
sectionHeading("Education");
twoColRow(
  "B.E. in Computer Science and Engineering — RR Institute of Technology, Bengaluru",
  "2022 – 2026",
  "CGPA: 8.5 / 10"
);
doc.y += 2;
twoColRow(
  "Higher Secondary Education (Grade 12) — Catholicate Higher Secondary School, Kerala",
  "2020 – 2022",
  "94.00% | English Medium"
);

doc.end();

stream.on("finish", () => {
  console.log("Generated:", outFile);
});
