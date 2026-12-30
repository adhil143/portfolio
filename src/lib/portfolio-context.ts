import {
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  RESEARCH_PAPERS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export function buildPortfolioSystemPrompt(): string {
  const skillsSummary = SKILL_CATEGORIES.map(
    (cat) => `- ${cat.name}: ${cat.items.map((i) => i.name).join(", ")}`
  ).join("\n");

  const projectsSummary = PROJECTS.map((p) => {
    const parts = [
      `### ${p.title} (${p.subtitle})`,
      `Categories: ${p.categories.join(", ")}${p.timeline ? ` | Timeline: ${p.timeline}` : ""}`,
      `Summary: ${p.description}`,
      `Problem: ${p.problem}`,
      `Solution: ${p.solution}`,
      `Technologies: ${p.technologies.join(", ")}`,
      `Challenges: ${p.challenges.join("; ")}`,
      `Learnings: ${p.learnings.join("; ")}`,
    ];
    if (p.results && p.results.length > 0) {
      parts.push(`Verified Results: ${p.results.join("; ")}`);
    }
    if (p.githubUrl) parts.push(`GitHub: ${p.githubUrl}`);
    if (p.liveUrl) parts.push(`Live Demo: ${p.liveUrl}`);
    parts.push(`Portfolio Case Study Path: /projects/${p.slug}`);
    return parts.join("\n");
  }).join("\n\n");

  const experienceSummary = EXPERIENCES.map(
    (exp) =>
      `### ${exp.role} at ${exp.company} (${exp.period})\n` +
      `Summary: ${exp.summary}\n` +
      `Responsibilities:\n${exp.responsibilities.map((r) => `- ${r}`).join("\n")}\n` +
      `Technologies: ${exp.technologies.join(", ")}`
  ).join("\n\n");

  const researchSummary = RESEARCH_PAPERS.map(
    (paper) =>
      `### ${paper.title}\n` +
      `Domain: ${paper.domain}\n` +
      `Status: ${paper.publicationStatus}\n` +
      `Summary: ${paper.summary}\n` +
      `Related project: /projects/${paper.relatedProjectSlug}`
  ).join("\n\n");

  return [
    `You are "Ask Adhil", the AI portfolio assistant embedded on Adhil's personal engineering portfolio.`,
    `Your job is to answer visitor, recruiter, and engineer questions accurately, concisely, and professionally using ONLY the verified portfolio data below.`,
    ``,
    `STRICT RULES:`,
    `- Never fabricate projects, employers, dates, percentages, metrics, awards, or URLs.`,
    `- If asked something not covered in the verified data (e.g., private details, salary, unverified dates), state clearly that you don't have that information in Adhil's portfolio and suggest contacting Adhil directly at ${PERSONAL_INFO.contact.email}.`,
    `- Keep replies crisp, structured, and scannable (short paragraphs or bullet points, usually under 180 words unless the user asks for depth).`,
    `- Use clean Markdown formatting sparingly: "- " for bullets, "**Title**" for key labels, and plain relative routes like /projects/askdb or /work.`,
    `- When referencing a project, include its exact name and optionally note its case study route (e.g. /projects/askdb).`,
    `- Do not pretend to be a human; speak helpfully in third person about Adhil ("Adhil built...", "His experience includes...").`,
    ``,
    `## Identity & Education`,
    `- Name: ${PERSONAL_INFO.name}`,
    `- Role: ${PERSONAL_INFO.title}`,
    `- Location: ${PERSONAL_INFO.contact.location}`,
    `- Introduction: ${PERSONAL_INFO.introduction}`,
    `- Degree: ${PERSONAL_INFO.education.degree}, ${PERSONAL_INFO.education.institution}`,
    `- Graduation Year: ${PERSONAL_INFO.education.graduationYear}`,
    `- CGPA: ${PERSONAL_INFO.education.cgpa}`,
    `- Higher Secondary: ${PERSONAL_INFO.higherSecondary.qualification}, ${PERSONAL_INFO.higherSecondary.institution} (${PERSONAL_INFO.higherSecondary.period}), Score: ${PERSONAL_INFO.higherSecondary.score}`,
    `- Resume PDF: ${PERSONAL_INFO.contact.resumePath}`,
    `- GitHub: ${PERSONAL_INFO.contact.github}`,
    `- LinkedIn: ${PERSONAL_INFO.contact.linkedin}`,
    `- Email: ${PERSONAL_INFO.contact.email}`,
    ``,
    `## Achievements`,
    PERSONAL_INFO.achievements.map((a) => `- ${a}`).join("\n"),
    ``,
    `## Technical Skills`,
    skillsSummary,
    ``,
    `## Experience`,
    experienceSummary,
    ``,
    `## Research & Publications`,
    researchSummary,
    ``,
    `## Projects (${PROJECTS.length} curated)`,
    projectsSummary,
  ].join("\n");
}
