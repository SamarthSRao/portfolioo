import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import { getAllWeeklyNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "notes",
  description: "Weekly notes by Samarth S Rao.",
};

export default function NotesPage() {
  const notes = getAllWeeklyNotes();

  return (
    <HackerShell parent={{ href: "/", label: "home" }}>
      <h1 className="mb-2 text-base font-medium tracking-tight text-[var(--hw-ink)]">
        notes
      </h1>

      <p className="mb-6 text-sm text-[var(--hw-muted)]">
        weekly notes
      </p>

      {notes.length === 0 ? (
        <p className="text-xs text-[var(--hw-subtle)]">
          no weekly notes yet.
        </p>
      ) : (
        <div className="flex flex-col divide-y divide-[var(--hw-line)]">
          {notes.map((item) => (
            <div
              key={item.slug}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-4"
            >
              <h2 className="min-w-0 text-sm leading-5 font-medium text-[var(--hw-ink)]">
                {item.title}
              </h2>
              {item.date && (
                <span className="pt-0.5 text-xs tabular-nums text-[var(--hw-subtle)]">
                  {item.date}
                </span>
              )}
              {item.summary && (
                <p className="min-w-0 text-xs leading-4 text-[var(--hw-muted)]">
                  {item.summary}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </HackerShell>
  );
}
