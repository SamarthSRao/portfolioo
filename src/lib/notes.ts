import fs from "node:fs";
import path from "node:path";

export type WeeklyNote = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export function getAllWeeklyNotes(): WeeklyNote[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith(".md"));

  const items = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const meta: Record<string, string> = {};
    if (match) {
      for (const line of match[1].split(/\r?\n/)) {
        const idx = line.indexOf(":");
        if (idx === -1) continue;
        meta[line.slice(0, idx).trim()] = line
          .slice(idx + 1)
          .trim()
          .replace(/^["']|["']$/g, "");
      }
    }
    return {
      slug,
      title: meta.title || slug,
      date: meta.date || "",
      summary: meta.summary || "",
    };
  });

  return items.sort((a, b) => b.date.localeCompare(a.date));
}

