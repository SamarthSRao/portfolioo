"use client";

import Link from "next/link";

export type WeeknoteSummary = {
  slug: string;
  week: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
};

function formatNumericDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function WeeknotesClient({ notes }: { notes: WeeknoteSummary[] }) {
  return (
    <div>
      <h1 className="text-base font-medium tracking-tight text-[var(--hw-ink)] mb-2">
        blog
      </h1>

      <p className="mb-6 text-sm text-[var(--hw-muted)]">
        notes on systems, storage, and engineering
      </p>

      <div className="flex flex-col divide-y divide-[var(--hw-line)]">
        {notes.map((note) => (
          <Link
            key={note.slug}
            href={`/weeknotes/${note.slug}`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-4 no-underline"
          >
            <h2 className="min-w-0 text-sm leading-5 font-medium text-[var(--hw-ink)] transition-colors group-hover:text-[var(--hw-accent)]">
              {note.title}
            </h2>
            <span className="pt-0.5 text-xs tabular-nums text-[var(--hw-subtle)]">
              {formatNumericDate(note.date)}
            </span>
            {note.summary && (
              <p className="min-w-0 text-xs leading-4 text-[var(--hw-muted)] transition-colors group-hover:text-[var(--hw-ink)]">
                {note.summary}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
