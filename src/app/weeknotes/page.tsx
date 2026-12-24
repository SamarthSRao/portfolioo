import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import WeeknotesClient from "@/components/hacker/WeeknotesClient";
import { formatLongDate } from "@/config/garden";
import { getAllWeeknotes } from "@/lib/weeknotes";

export const metadata: Metadata = {
  title: "weeknotes/",
  description:
    "Weekly notes on backend systems, storage engines, reading, and web experiments.",
};

export default function WeeknotesPage() {
  const notes = getAllWeeknotes();
  const summaries = notes.map(({ slug, week, title, date, summary, tags }) => ({
    slug,
    week,
    title,
    date,
    summary,
    tags,
  }));

  return (
    <HackerShell
      parent={{ href: "/", label: "Home" }}
      updated={notes[0] ? formatLongDate(notes[0].date) : undefined}
    >
      <WeeknotesClient notes={summaries} />
    </HackerShell>
  );
}
