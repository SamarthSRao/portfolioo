"use client";

import { useState } from "react";
import Link from "next/link";
import { formatLongDate } from "@/config/garden";

export type WeeknoteSummary = {
  slug: string;
  week: string;
  title: string;
  date: string;
  tags: string[];
};

export default function WeeknotesClient({ notes }: { notes: WeeknoteSummary[] }) {
  const allTags = Array.from(new Set(notes.flatMap((w) => w.tags)));
  const [tag, setTag] = useState<string>("all");

  const visible =
    tag === "all" ? notes : notes.filter((w) => w.tags.includes(tag));

  return (
    <div>
      <h1 className="hw-pixel-heading mb-3">blog/</h1>

      <p className="mb-4 text-[var(--hw-muted)]">
        Engineering write-ups with interactive visual demonstrations, backed by{" "}
        <code className="text-[12.5px]">content/weeknotes/*.md</code>. Also on{" "}
        <a href="/rss.xml" className="hw-link">
          rss
        </a>
        .
      </p>

      <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px]">
        {["all", ...allTags].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTag(t)}
            className="cursor-pointer px-1"
            style={{
              backgroundColor: tag === t ? "var(--hw-link-hover-bg)" : "transparent",
              color: tag === t ? "var(--hw-link-hover-ink)" : "var(--hw-link)",
            }}
          >
            {t === "all" ? "all" : `#${t}`}
          </button>
        ))}
      </div>

      <ul className="m-0 list-none space-y-2.5 p-0">
        {visible.map((note) => (
          <li key={note.slug} className="leading-snug">
            <span className="mr-2">-</span>
            <span>[{formatLongDate(note.date)}]</span>{" "}
            <Link href={`/weeknotes/${note.slug}`} className="hw-link">
              ({note.week}) {note.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
