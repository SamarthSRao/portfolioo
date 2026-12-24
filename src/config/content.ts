export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  link: string;
  stars: string;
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
    title: "Hackblog",
    description: "A blog platform built with Next.js and deployed on AWS Amplify.",
    tags: ["Next.js", "Blog", "AWS Amplify"],
    link: "https://main.d2ncu76bbgdazq.amplifyapp.com/",
    stars: "Live",
  },
  {
    title: "WAL KV Store",
    description:
      "A Go write-ahead log writer. Appends set and delete entries with a CRC32 checksum, a mutex around each write, and fsync on every append.",
    tags: ["Go", "WAL"],
    link: "https://github.com/SamarthSRao/Wal-Kv",
    stars: "GitHub",
  },
  {
    title: "Jss Rooms",
    description:
      "Campus Connectivity & Event Management Platform with real-time chat and QR ticketing. Used by 400+ students during college fests.",
    tags: ["Go", "React 19", "PostgreSQL", "WebSockets", "Framer Motion"],
    link: "https://jssroom.space/",
    stars: "400+ Users",
  },
  {
    title: "Inter Prep",
    description:
      "Collaborative interview preparation platform with category-based question banks and real-time progress tracking.",
    tags: ["Go", "Gin", "React 18", "PostgreSQL", "Tailwind CSS"],
    link: "https://prepterview.vercel.app/",
    stars: "Live",
  },
  {
    title: "Eco-Quest",
    description:
      "Sustainable activity tracker incentivizing eco-friendly living through gamified milestones and leaderboards.",
    tags: ["Node.js", "Express", "MongoDB", "React 18", "JWT"],
    link: "https://github.com/SamarthSRao/eco-rewards",
    stars: "GitHub",
  },
  {
    title: "reactorDb",
    description:
      "An early-stage Git-style content-addressed object store. The code so far is a blob type and a test; the project plan covers objects, packfiles, and refs.",
    tags: ["Go", "Storage"],
    link: "https://github.com/SamarthSRao/reactorDb",
    stars: "GitHub",
  },
  {
    title: "RSS Aggregator",
    description: "A custom RSS aggregator service for processing feeds.",
    tags: ["Go", "Backend"],
    link: "https://github.com/SamarthSRao/rss",
    stars: "GitHub",
  },
  {
    title: "tcp_next",
    description:
      "A Postgres connection-pooling proxy. It accepts client connections and forwards simple queries to a fixed pool of backend connections.",
    tags: ["Go", "Postgres"],
    link: "https://github.com/SamarthSRao/tcp_next",
    stars: "GitHub",
  },
  {
    title: "sbloom",
    description: "Implementation of a Scalable Bloom Filter.",
    tags: ["Go", "Data Structures"],
    link: "https://github.com/SamarthSRao/sbloom",
    stars: "GitHub",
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

