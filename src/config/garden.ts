export type Weeknote = {
  slug: string;
  week: string;
  title: string;
  date: string; // ISO YYYY-MM-DD
  summary: string;
  tags: string[];
  body: string[];
  links?: { label: string; href: string }[];
};

export type GardenEvent = {
  id: string;
  title: string;
  date: string; // Display string e.g. "26-27 September 2026"
  isoDate: string; // For sorting
  status: "upcoming" | "past";
  kind: "meetup" | "conference" | "hackathon" | "talk";
  location: string;
  url: string;
  shortCode: string; // 2-char retro favicon monogram
  accent: string;
  note?: string;
};

export type GardenNote = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  summary: string;
  href: string;
  external?: boolean;
};

/**
 * Single source of truth for weeknotes, events, notes, and random page links.
 * Replace or append entries here — the sidebar tree, /weeknotes, /events,
 * and /rss.xml all update automatically.
 *
 * NOTE: Starter weeknotes and events below are templates based on Samarth's
 * documented projects and the BLR dev scene — swap them with your actual logs.
 */
export const WEEKNOTES: Weeknote[] = [
  {
    slug: "b-plus-trees-buffer-pools-and-blocks",
    week: "databases",
    title: "B+ Trees, Buffer Pools and Blocks : The high-level memory hierarchy of database systems",
    date: "2026-07-06",
    summary:
      "How data travels from disk sectors and OS blocks into slotted pages, buffer pool frames, and B+ tree indexes.",
    tags: ["databases", "storage", "internals"],
    body: [
      "How a DBMS moves bits from disk sectors and OS blocks into slotted pages, buffer pool frames, and B+ tree indexes.",
    ],
    links: [
      {
        label: "Original X Article",
        href: "https://x.com/Samarthssrao/status/2074189149318578367",
      },
    ],
  },
];

export const RECURRING_EVENT = {
  prefix: "Regularly keeping an eye on",
  label: "Indie Web Club Bangalore",
  url: "https://blr.indiewebclub.org/",
  note: "and local BLR systems / open-source meetups.",
};

export const EVENTS: GardenEvent[] = [
  {
    id: "indieweb-blr-next",
    title: "Indie Web Club Bangalore",
    date: "Bi-weekly Saturdays",
    isoDate: "2027-01-02",
    status: "upcoming",
    kind: "meetup",
    location: "Bengaluru, IN",
    url: "https://blr.indiewebclub.org/",
    shortCode: "IW",
    accent: "#9ad284",
    note: "Personal websites, small web, RSS, and tinkering sessions.",
  },
  {
    id: "fosshack-2026",
    title: "FOSS Hack 2026",
    date: "Feb 2026",
    isoDate: "2026-02-21",
    status: "past",
    kind: "hackathon",
    location: "India / Hybrid",
    url: "https://fossunited.org/fosshack",
    shortCode: "FH",
    accent: "#70a4b2",
    note: "Annual FOSS United open-source hackathon. (Template entry — edit with yours.)",
  },
  {
    id: "indiafoss-2026",
    title: "IndiaFOSS 2026",
    date: "26-27 September 2026",
    isoDate: "2026-09-26",
    status: "past",
    kind: "conference",
    location: "Bengaluru, IN",
    url: "https://fossunited.org/indiafoss/2026",
    shortCode: "IF",
    accent: "#b8c76f",
    note: "Two days of Indian open-source talks, databases, Linux, and hallway track.",
  },
  {
    id: "blr-systems-meetup",
    title: "BLR Backend & Databases Meetup",
    date: "October 2026",
    isoDate: "2026-10-18",
    status: "past",
    kind: "meetup",
    location: "Bengaluru, IN",
    url: "https://fossunited.org/",
    shortCode: "DB",
    accent: "#6c5eb5",
    note: "Template slot — swap in your favorite local meetup, talk, or college fest event.",
  },
  {
    id: "jss-rooms-fest",
    title: "JSS Campus Fest (Jss Rooms live)",
    date: "2025",
    isoDate: "2025-05-10",
    status: "past",
    kind: "talk",
    location: "Bengaluru, IN",
    url: "https://jssroom.space/",
    shortCode: "JR",
    accent: "#9a6759",
    note: "Shipped real-time chat & QR ticketing used by 400+ students during college fests.",
  },
];

export const NOTES_LINKS: GardenNote[] = [];

export const USES_GROUPS = [
  {
    heading: "Languages",
    items: [
      { name: "Go", note: "Default for storage engines, proxies, and backend services." },
      { name: "Python", note: "Production data pipelines and automation scripts." },
      { name: "TypeScript / JavaScript", note: "UIs, Next.js experiments, and tooling." },
      { name: "Java & SQL", note: "Core backend fundamentals and query tuning." },
    ],
  },
  {
    heading: "Data & Infra",
    items: [
      { name: "PostgreSQL", note: "Primary relational DB (plus building a toy pooler for it)." },
      { name: "Redis / MongoDB", note: "Caching, ephemeral state, and document stores." },
      { name: "Kafka", note: "Event streams and async pipelines." },
      { name: "Docker & Linux/Shell", note: "Daily driver environment and reproducible builds." },
    ],
  },
  {
    heading: "Protocols & APIs",
    items: [
      { name: "gRPC / REST / WebSockets", note: "Service boundaries, APIs, and live event chat." },
      { name: "JWT / OAuth2", note: "Stateless auth and session wiring." },
    ],
  },
];

export const RANDOM_PAGES = [
  {
    href: "/weeknotes/2026-W49",
    label: "/weeknotes/2026-W49",
    blurb: "Notes from tightening CRC32 checksums and fsync ordering in Wal-Kv.",
  },
  {
    href: "/events",
    label: "/events",
    blurb: "BLR meetups, hackathons, conferences, and community hangouts.",
  },
  {
    href: "/projects",
    label: "/projects",
    blurb: "All backend experiments: WAL KV Store, reactorDb, tcp_next, sbloom, and more.",
  },
  {
    href: "/now",
    label: "/now",
    blurb: "What I am currently building, reading, and tinkering with.",
  },
  {
    href: "/shelf",
    label: "/shelf",
    blurb: "3D bookshelf of systems books and classics I keep nearby.",
  },
  {
    href: "/terminal",
    label: "/terminal",
    blurb: "Interactive prompt. Type HELP or LIST to poke around.",
  },
];

export function formatLongDate(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

