import {
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { ARCHITECTURES } from "@/data/architectures";

export type TerminalCommandName =
  | "help"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "github"
  | "linkedin"
  | "resume"
  | "contact"
  | "architecture"
  | "lab"
  | "recruiter"
  | "clear"
  | "exit";

export interface CommandDefinition {
  name: TerminalCommandName;
  description: string;
  usage?: string;
}

export const TERMINAL_COMMANDS: CommandDefinition[] = [
  { name: "help", description: "Display all available commands and tips" },
  { name: "about", description: "Display Adhil's professional introduction" },
  { name: "projects", description: "List featured projects with links" },
  { name: "skills", description: "Display categorized technical skills" },
  { name: "experience", description: "Display internship experience" },
  { name: "education", description: "Display degree, institution, and CGPA" },
  { name: "github", description: "Open GitHub profile (github.com/adhil143)" },
  { name: "linkedin", description: "Open LinkedIn profile (linkedin.com/in/adhil11)" },
  { name: "resume", description: "Open / download resume PDF" },
  { name: "contact", description: "Display email and social links" },
  { name: "architecture", description: "Navigate to Architecture Explorer (/architecture)" },
  { name: "lab", description: "Navigate to Engineering Lab (/lab)" },
  { name: "recruiter", description: "Open Recruiter Mode (/recruiter)" },
  { name: "clear", description: "Clear terminal output" },
  { name: "exit", description: "Close Terminal Mode" },
];

export const EXAMPLE_COMMANDS: TerminalCommandName[] = [
  "help",
  "about",
  "projects",
  "skills",
  "architecture",
  "recruiter",
];

const COMMAND_NAMES = new Set<string>(TERMINAL_COMMANDS.map((c) => c.name));

export type TerminalLink = {
  label: string;
  href: string;
  external?: boolean;
  download?: string;
};

export interface TerminalEntrySection {
  heading?: string;
  lines?: string[];
  links?: TerminalLink[];
  /** Inline compact items like tech tags */
  tags?: string[];
}

export type TerminalSideEffect =
  | { type: "clear" }
  | { type: "exit" }
  | { type: "navigate"; href: string }
  | { type: "open_external"; href: string };

export interface CommandResult {
  tone: "normal" | "accent" | "error" | "muted";
  sections: TerminalEntrySection[];
  sideEffect?: TerminalSideEffect;
}

/** Returns matching allowlisted command names for Tab autocomplete */
export function autocompleteCommand(rawInput: string): string[] {
  const prefix = rawInput.trim().toLowerCase();
  if (!prefix) return TERMINAL_COMMANDS.map((c) => c.name);
  return TERMINAL_COMMANDS.map((c) => c.name).filter((cmd) =>
    cmd.startsWith(prefix)
  );
}

/** Simple Levenshtein distance for typo hints on invalid commands */
function editDistance(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array<number>(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function findClosestCommand(token: string): string | null {
  let best: { name: string; score: number } | null = null;
  for (const cmd of TERMINAL_COMMANDS) {
    if (cmd.name.startsWith(token.slice(0, 2)) && token.length >= 2) {
      const dist = editDistance(token, cmd.name);
      if (!best || dist < best.score) best = { name: cmd.name, score: dist };
    } else {
      const dist = editDistance(token, cmd.name);
      if (dist <= 2 && (!best || dist < best.score)) {
        best = { name: cmd.name, score: dist };
      }
    }
  }
  return best && best.score <= 3 ? best.name : null;
}

const ARCH_SLUGS = new Set(ARCHITECTURES.map((a) => a.projectSlug));

/** Strictly allowlisted command parser — never executes OS/eval/env logic */
export function runTerminalCommand(rawInput: string): CommandResult {
  const cleaned = rawInput.trim();
  const cmd = cleaned.split(/\s+/)[0]?.toLowerCase() ?? "";

  if (!cmd) {
    return { tone: "muted", sections: [] };
  }

  if (!COMMAND_NAMES.has(cmd)) {
    const suggestion = findClosestCommand(cmd);
    return {
      tone: "error",
      sections: [
        {
          lines: [
            `command not found: ${cmd}`,
            suggestion
              ? `Did you mean '${suggestion}'? Type 'help' to list all supported commands.`
              : `Type 'help' to list all supported commands.`,
          ],
          links: suggestion ? undefined : [],
        },
      ],
    };
  }

  switch (cmd as TerminalCommandName) {
    case "help":
      return {
        tone: "normal",
        sections: [
          {
            heading: "Available Commands",
            lines: TERMINAL_COMMANDS.map(
              (c) => `${c.name.padEnd(14, " ")} ${c.description}`
            ),
          },
          {
            heading: "Keyboard Shortcuts",
            lines: [
              "Ctrl + `       Toggle Terminal Mode open/close",
              "Arrow Up/Down  Browse command history",
              "Tab            Autocomplete command names",
              "Escape         Close Terminal Mode",
            ],
          },
        ],
      };

    case "about":
      return {
        tone: "normal",
        sections: [
          {
            heading: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`,
            lines: [
              `Location: ${PERSONAL_INFO.contact.location}`,
              "",
              PERSONAL_INFO.introduction,
            ],
            links: [
              { label: "View Recruiter Mode →", href: "/recruiter" },
              { label: "Architecture Explorer →", href: "/architecture" },
            ],
          },
        ],
      };

    case "projects": {
      const featured = PROJECTS.filter((p) => p.featured);
      return {
        tone: "normal",
        sections: [
          ...featured.map((project) => {
            const links: TerminalLink[] = [
              { label: "Case Study", href: `/projects/${project.slug}` },
            ];
            if (ARCH_SLUGS.has(project.slug)) {
              links.push({
                label: "Architecture",
                href: `/architecture?project=${project.slug}`,
              });
            }
            if (project.githubUrl) {
              links.push({
                label: "GitHub",
                href: project.githubUrl,
                external: true,
              });
            }
            if (project.liveUrl) {
              links.push({
                label: "Live Demo",
                href: project.liveUrl,
                external: true,
              });
            }
            return {
              heading: `${project.title}  [${project.category}]`,
              lines: [project.subtitle],
              links,
            };
          }),
          {
            lines: [
              `Showing ${featured.length} featured systems out of ${PROJECTS.length} curated projects.`,
            ],
            links: [{ label: `Explore all ${PROJECTS.length} in /work →`, href: "/work" }],
          },
        ],
      };
    }

    case "skills":
      return {
        tone: "normal",
        sections: SKILL_CATEGORIES.map((category) => ({
          heading: category.name,
          tags: category.items.map((item) => item.name),
        })),
      };

    case "experience":
      return {
        tone: "normal",
        sections: EXPERIENCES.map((exp) => ({
          heading: `${exp.role} @ ${exp.company}  (${exp.period})`,
          lines: [exp.summary, ...exp.responsibilities.map((r) => `• ${r}`)],
        })),
      };

    case "education":
      return {
        tone: "normal",
        sections: [
          {
            heading: PERSONAL_INFO.education.degree,
            lines: [
              PERSONAL_INFO.education.institution,
              `Graduation Year: ${PERSONAL_INFO.education.graduationYear}`,
              `CGPA: ${PERSONAL_INFO.education.cgpa}`,
            ],
          },
          {
            heading: PERSONAL_INFO.higherSecondary.qualification,
            lines: [
              PERSONAL_INFO.higherSecondary.institution,
              `Period: ${PERSONAL_INFO.higherSecondary.period}  |  Score: ${PERSONAL_INFO.higherSecondary.score}`,
            ],
          },
        ],
      };

    case "github":
      return {
        tone: "accent",
        sections: [
          {
            lines: [`Opening GitHub profile: ${PERSONAL_INFO.contact.github}`],
            links: [
              {
                label: "github.com/adhil143",
                href: PERSONAL_INFO.contact.github,
                external: true,
              },
            ],
          },
        ],
        sideEffect: {
          type: "open_external",
          href: PERSONAL_INFO.contact.github,
        },
      };

    case "linkedin":
      return {
        tone: "accent",
        sections: [
          {
            lines: [`Opening LinkedIn profile: ${PERSONAL_INFO.contact.linkedin}`],
            links: [
              {
                label: "linkedin.com/in/adhil11",
                href: PERSONAL_INFO.contact.linkedin,
                external: true,
              },
            ],
          },
        ],
        sideEffect: {
          type: "open_external",
          href: PERSONAL_INFO.contact.linkedin,
        },
      };

    case "resume":
      return {
        tone: "accent",
        sections: [
          {
            lines: ["Opening Adhil's Resume PDF..."],
            links: [
              {
                label: "Open Resume PDF",
                href: PERSONAL_INFO.contact.resumePath,
                external: true,
              },
              {
                label: "Download Adhil_Resume.pdf",
                href: PERSONAL_INFO.contact.resumePath,
                download: "Adhil_Resume.pdf",
              },
            ],
          },
        ],
        sideEffect: {
          type: "open_external",
          href: PERSONAL_INFO.contact.resumePath,
        },
      };

    case "contact":
      return {
        tone: "normal",
        sections: [
          {
            heading: "Direct Contact",
            lines: [`Location: ${PERSONAL_INFO.contact.location}`],
            links: [
              {
                label: PERSONAL_INFO.contact.email,
                href: `mailto:${PERSONAL_INFO.contact.email}`,
              },
              {
                label: "LinkedIn",
                href: PERSONAL_INFO.contact.linkedin,
                external: true,
              },
              {
                label: "GitHub",
                href: PERSONAL_INFO.contact.github,
                external: true,
              },
              {
                label: "Contact Form →",
                href: "/#contact",
              },
            ],
          },
        ],
      };

    case "architecture":
      return {
        tone: "accent",
        sections: [
          { lines: ["Navigating to Interactive Architecture Explorer (/architecture)..."] },
        ],
        sideEffect: { type: "navigate", href: "/architecture" },
      };

    case "lab":
      return {
        tone: "accent",
        sections: [
          { lines: ["Navigating to The Engineering Lab (/lab)..."] },
        ],
        sideEffect: { type: "navigate", href: "/lab" },
      };

    case "recruiter":
      return {
        tone: "accent",
        sections: [
          { lines: ["Opening Recruiter Mode (/recruiter)..."] },
        ],
        sideEffect: { type: "navigate", href: "/recruiter" },
      };

    case "clear":
      return {
        tone: "muted",
        sections: [],
        sideEffect: { type: "clear" },
      };

    case "exit":
      return {
        tone: "muted",
        sections: [{ lines: ["Closing Terminal Mode..."] }],
        sideEffect: { type: "exit" },
      };
  }
}
