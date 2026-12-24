import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HackerShell from "@/components/hacker/HackerShell";
import MarkdownRenderer from "@/components/hacker/MarkdownRenderer";
import VisualDemos from "@/components/hacker/VisualDemos";
import { formatLongDate } from "@/config/garden";
import { getAllWeeknotes } from "@/lib/weeknotes";

export function generateStaticParams() {
  return getAllWeeknotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getAllWeeknotes().find((w) => w.slug === slug);
  if (!note) return { title: "Not found" };
  return {
    title: `(${note.week}) ${note.title}`,
    description: note.summary,
  };
}

export default async function WeeknoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllWeeknotes();
  const idx = all.findIndex((w) => w.slug === slug);
  if (idx === -1) notFound();

  const note = all[idx];
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <HackerShell
      parent={{ href: "/weeknotes", label: "weeknotes/" }}
      updated={formatLongDate(note.date)}
    >
      <article>
        <h1 className="hw-pixel-heading mb-3">
          ({note.week}) {note.title}
        </h1>

        <div className="mb-6 flex flex-wrap gap-2 text-[12px]">
          {note.tags.map((t) => (
            <span
              key={t}
              className="rounded-[3px] px-1.5 py-0.5 text-[11px]"
              style={{
                backgroundColor: "var(--hw-tag-bg)",
                color: "var(--hw-tag-ink)",
              }}
            >
              #{t}
            </span>
          ))}
        </div>

        <VisualDemos demo={note.demo} />

        <MarkdownRenderer blocks={note.blocks} />

        <nav
          aria-label="Weeknote pagination"
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hw-rule)] pt-4 text-[13px]"
        >
          {older ? (
            <Link href={`/weeknotes/${older.slug}`} className="hw-link">
              ← ({older.week}) {older.title}
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/weeknotes/${newer.slug}`} className="hw-link">
              ({newer.week}) {newer.title} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </HackerShell>
  );
}
