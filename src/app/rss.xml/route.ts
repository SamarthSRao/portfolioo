import { EVENTS } from "@/config/garden";
import { SITE_TITLE, SITE_URL } from "@/config/site";
import { getAllWeeknotes } from "@/lib/weeknotes";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const weeknoteItems = getAllWeeknotes().map((note) => {
    const url = `${SITE_URL}/weeknotes/${note.slug}`;
    const pubDate = new Date(`${note.date}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(`(${note.week}) ${note.title}`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(note.summary)}</description>
    </item>`;
  });

  const eventItems = EVENTS.filter((e) => e.isoDate >= "2026-01-01").map((ev) => {
    const url = `${SITE_URL}/events#${ev.id}`;
    const pubDate = new Date(`${ev.isoDate}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(`Event: ${ev.title} (${ev.date})`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(`${ev.location}${ev.note ? " — " + ev.note : ""}`)}</description>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_TITLE} — weeknotes & events`)}</title>
    <link>${SITE_URL}</link>
    <description>Weeknotes, events, backend systems experiments, and notes from Samarth S Rao in BLR, India.</description>
    <language>en-in</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${[...weeknoteItems, ...eventItems].join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
