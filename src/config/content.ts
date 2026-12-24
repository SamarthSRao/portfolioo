export type ProjectBenchmark = {
  label: string;
  value: string;
  note?: string;
};

export type ProjectItem = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  tags: string[];
  link: string;
  linkLabel?: string;
  stars: string;
  overview: string[];
  specs: ProjectBenchmark[];
  notes?: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
  points?: string[];
  skills: string[];
  link: string;
};

export const projects: ProjectItem[] = [
  {
    slug: "wal-kv",
    title: "WAL KV Store",
    subtitle: "append-only write-ahead log in go with crc32 framing and fsync durability",
    description:
      "A Go write-ahead log writer. Appends set and delete entries with a CRC32 checksum, a mutex around each write, and fsync on every append.",
    date: "2026",
    tags: ["Go", "WAL", "Storage"],
    link: "https://github.com/SamarthSRao/Wal-Kv",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "wal-kv adds crash durability to an in-memory key-value store by appending every SET (0x01) and DEL (0x02) mutation to an append-only log before updating memory.",
      "each entry carries op (1B), key_len (4B), val_len (4B), key, value, timestamp (8B), and a 4-byte CRC32 IEEE checksum over all preceding bytes. on startup, recovery replays entries sequentially and halts cleanly if a torn tail write fails checksum verification.",
    ],
    specs: [
      { label: "entry header", value: "1B op + 4B key_len + 4B val_len", note: "fixed binary framing" },
      { label: "integrity", value: "CRC32 (4 bytes)", note: "halts replay on mismatch" },
      { label: "durability", value: "mutex + fsync per append", note: "sync before in-memory apply" },
      { label: "compaction", value: "snapshot + log truncation", note: "replaces pre-snapshot WAL" },
    ],
    notes: [
      "pkg/wal/writer.go serializes concurrent writers under a mutex and calls file.Sync() on each write.",
      "pkg/wal/recovery_test.go verifies pre-crash state reconstruction and torn-tail truncation.",
    ],
  },
  {
    slug: "tcp-next",
    title: "tcp_next",
    subtitle: "pgwire connection-pooling proxy multiplexing clients over a fixed backend pool",
    description:
      "A Postgres connection-pooling proxy. It accepts client connections and forwards simple queries to a fixed pool of backend connections.",
    date: "2026",
    tags: ["Go", "Postgres", "pgwire"],
    link: "https://github.com/SamarthSRao/tcp_next",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "tcp_next listens on :5433 and pre-dials 10 TCP connections to PostgreSQL on localhost:5432, speaking the PostgreSQL wire protocol (pgwire) directly.",
      "clients receive an immediate 'N' to SSLRequest, authenticate via the proxy's saved ParameterStatus / BackendKeyData / ReadyForQuery handshake, and get multiplexed across backend sockets per transaction.",
    ],
    specs: [
      { label: "listen / upstream", value: ":5433 -> localhost:5432", note: "10 pre-dialed backend sockets" },
      { label: "pooling mode", value: "transaction-level (ReadyForQuery)", note: "returns on 'I', pinned on 'T'/'E'" },
      { label: "startup cache", value: "1x per backend socket", note: "cleartext or MD5 via PGPASSWORD" },
      { label: "query scope", value: "simple-query protocol", note: "Go net + pkg/pgwire + pkg/pool" },
    ],
    notes: [
      "ReadyForQuery ('Z') status 'I' (idle) returns the backend socket to the pool immediately.",
      "Status 'T' (in transaction) or 'E' (failed transaction) keeps the backend pinned to the client until COMMIT/ROLLBACK.",
    ],
  },
  {
    slug: "reactordb",
    title: "reactorDb",
    subtitle: "early-stage git-style content-addressed object store in go",
    description:
      "An early-stage Git-style content-addressed object store. The code so far is a blob type and a test; the project plan covers objects, packfiles, and refs.",
    date: "2026",
    tags: ["Go", "Storage"],
    link: "https://github.com/SamarthSRao/reactorDb",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "reactorDb explores Git-style content-addressed storage from first principles, starting with an immutable blob type and round-trip tests in internal/object/blob.go.",
      "the project_plan.md roadmap covers content-addressed object hashing, fan-out object directories, refs, and packfile compaction.",
    ],
    specs: [
      { label: "current scope", value: "internal/object/blob.go + test", note: "immutable blob primitive" },
      { label: "addressing", value: "content-hash object key", note: "automatic payload deduplication" },
      { label: "roadmap", value: "objects, packfiles, refs", note: "documented in project_plan.md" },
    ],
  },
  {
    slug: "sbloom",
    title: "sbloom",
    subtitle: "scalable bloom filter implementation in go",
    description: "Implementation of a Scalable Bloom Filter.",
    date: "2026",
    tags: ["Go", "Data Structures"],
    link: "https://github.com/SamarthSRao/sbloom",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "sbloom is a compact Go implementation of a Scalable Bloom Filter (bloom.go + main.go) that grows dynamically by chaining filter slices as capacity fills.",
      "used in storage engines ahead of disk/SSTable reads to reject missing keys in O(k) bit probes with zero false negatives.",
    ],
    specs: [
      { label: "lookup time", value: "O(k) bit probes", note: "zero false negatives" },
      { label: "growth model", value: "chained scalable slices", note: "adds tighter filter on fill" },
      { label: "language", value: "Go", note: "bloom.go + main.go" },
    ],
  },
  {
    slug: "hackblog",
    title: "Hackblog",
    subtitle: "hacker-news-inspired tech blog platform on next.js and aws amplify",
    description: "A blog platform built with Next.js and deployed on AWS Amplify.",
    date: "2026",
    tags: ["Next.js", "Blog", "AWS Amplify"],
    link: "https://github.com/SamarthSRao/hackblog",
    linkLabel: "repo",
    stars: "Live",
    overview: [
      "Hackblog pairs a minimalist Hacker News-style reading/commenting feed with a Drizzle ORM + PostgreSQL backend and Docker Compose setup.",
      "built with Express/Drizzle routes for stories, votes, threaded comments, and auth.",
    ],
    specs: [
      { label: "frontend", value: "Next.js / React + Vite", note: "HN-inspired thread layout" },
      { label: "backend", value: "Node.js + Drizzle ORM", note: "PostgreSQL schema & migrations" },
      { label: "hosting", value: "AWS Amplify + Docker", note: "docker-compose.yml included" },
    ],
  },
  {
    slug: "jss-rooms",
    title: "Jss Rooms",
    subtitle: "campus connectivity & event platform used by 400+ students",
    description:
      "Campus Connectivity & Event Management Platform with real-time chat and QR ticketing. Used by 400+ students during college fests.",
    date: "2026",
    tags: ["Go", "React 19", "PostgreSQL", "WebSockets", "Framer Motion"],
    link: "https://jssroom.space/",
    linkLabel: "live",
    stars: "400+ Users",
    overview: [
      "built and shipped for college fests, handling live event discovery, WebSocket room chat, and QR-code ticket verification.",
      "served 400+ active students with a Go backend, PostgreSQL persistence, and React 19 frontend.",
    ],
    specs: [
      { label: "peak usage", value: "400+ students", note: "live college fest traffic" },
      { label: "realtime", value: "WebSockets", note: "room chat & live updates" },
      { label: "ticketing", value: "QR code pass verification", note: "backed by PostgreSQL" },
    ],
  },
  {
    slug: "inter-prep",
    title: "Inter Prep",
    subtitle: "collaborative interview prep platform with real-time progress tracking",
    description:
      "Collaborative interview preparation platform with category-based question banks and real-time progress tracking.",
    date: "2026",
    tags: ["Go", "Gin", "React 18", "PostgreSQL", "Tailwind CSS"],
    link: "https://prepterview.vercel.app/",
    linkLabel: "live",
    stars: "Live",
    overview: [
      "organizes DSA and systems interview prep into topic-based question banks with shared progress tracking.",
      "powered by a Go/Gin API backed by PostgreSQL and a React 18 + Tailwind CSS client.",
    ],
    specs: [
      { label: "api", value: "Go + Gin", note: "REST endpoints + PostgreSQL" },
      { label: "client", value: "React 18 + Tailwind", note: "deployed on Vercel" },
    ],
  },
  {
    slug: "eco-quest",
    title: "Eco-Quest",
    subtitle: "gamified sustainable activity tracker with milestones and leaderboards",
    description:
      "Sustainable activity tracker incentivizing eco-friendly living through gamified milestones and leaderboards.",
    date: "2026",
    tags: ["Node.js", "Express", "MongoDB", "React 18", "JWT"],
    link: "https://github.com/SamarthSRao/eco-rewards",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "tracks daily eco-friendly habits with JWT-authenticated accounts, milestone badges, and community leaderboards.",
    ],
    specs: [
      { label: "backend", value: "Node.js + Express + MongoDB", note: "JWT auth & leaderboard API" },
      { label: "frontend", value: "React 18", note: "gamified milestone UI" },
    ],
  },
  {
    slug: "rss-aggregator",
    title: "RSS Aggregator",
    subtitle: "custom feed ingestion and aggregation service in go",
    description: "A custom RSS aggregator service for processing feeds.",
    date: "2026",
    tags: ["Go", "Backend"],
    link: "https://github.com/SamarthSRao/rss",
    linkLabel: "repo",
    stars: "GitHub",
    overview: [
      "fetches, parses, and indexes RSS/Atom feeds on a background schedule with Go.",
    ],
    specs: [
      { label: "runtime", value: "Go", note: "concurrent feed worker" },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Beagle Corporation",
    role: "Contract Software Engineer",
    period: "Present",
    description:
      "Contract engineering for Rival (rival.io), building and maintaining a production data pipeline for an automotive client. Work on AI-assisted automation for client media projects, collaborating with the client's PM and QA.",
    points: [
      "Contract engineering for Rival (rival.io), building and maintaining a production data pipeline for an automotive client.",
      "Work on AI-assisted automation for client media projects, collaborating with the client's PM and QA.",
    ],
    skills: ["Python", "SQL", "Data Pipelines", "AI tooling"],
    link: "https://beaglecorp.com/",
  },
  {
    company: "Surya Fintech",
    role: "Intern",
    period: "Jun 2026 - Sep 2026",
    description: "Backend Developer Intern working on financial technologies.",
    skills: ["Go", "Gin", "PostgreSQL", "WebSockets", "GORM"],
    link: "",
  },
];
