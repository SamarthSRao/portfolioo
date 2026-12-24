import fs from "node:fs";
import path from "node:path";

export type MarkdownWeeknote = {
  slug: string;
  week: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  demo?: string;
  rawMarkdown: string;
  blocks: MarkdownBlock[];
};

export type MarkdownBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; code: string };

const WEEKNOTES_DIR = path.join(process.cwd(), "content", "weeknotes");

function parseFrontmatter(raw: string): {
  meta: Record<string, string | string[]>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };

  const meta: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val.startsWith("[") && val.endsWith("]")) {
      meta[key] = val
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      val = val.replace(/^["']|["']$/g, "");
      meta[key] = val;
    }
  }
  return { meta, body: match[2].trim() };
}

function parseMarkdownBlocks(body: string): MarkdownBlock[] {
  const lines = body.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push({ type: "heading", level: 3, text: line.slice(4).trim() });
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ type: "heading", level: 2, text: line.slice(3).trim() });
      i++;
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].startsWith("- ") || lines[i].startsWith("* "))
      ) {
        items.push(lines[i].slice(2).trim());
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("* ")
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", text: paraLines.join(" ") });
  }

  return blocks;
}

export function getAllWeeknotes(): MarkdownWeeknote[] {
  if (!fs.existsSync(WEEKNOTES_DIR)) return [];
  const files = fs
    .readdirSync(WEEKNOTES_DIR)
    .filter((f) => f.endsWith(".md"));

  const notes = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(WEEKNOTES_DIR, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const tags = Array.isArray(meta.tags) ? meta.tags : [];
    return {
      slug,
      week: typeof meta.week === "string" ? meta.week : `#${slug}`,
      title: typeof meta.title === "string" ? meta.title : slug,
      date: typeof meta.date === "string" ? meta.date : "2026-01-01",
      summary: typeof meta.summary === "string" ? meta.summary : "",
      tags,
      demo: typeof meta.demo === "string" ? meta.demo : undefined,
      rawMarkdown: body,
      blocks: parseMarkdownBlocks(body),
    };
  });

  return notes.sort((a, b) => b.date.localeCompare(a.date));
}

