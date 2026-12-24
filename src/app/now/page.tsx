import type { Metadata } from "next";
import Link from "next/link";
import HackerShell from "@/components/hacker/HackerShell";
import { books } from "@/components/Books";

export const metadata: Metadata = {
  title: "Now",
  description: "What Samarth is currently building, reading, and learning.",
};

export default function NowPage() {
  const reading = books.filter((b) => b.status === "Reading");

  return (
    <HackerShell parent={{ href: "/", label: "Home" }} updated="BLR, India">
      <h1 className="hw-pixel-heading mb-4 text-[34px] leading-none sm:text-[42px]">
        Now
      </h1>

      <p className="mb-7 text-[14.5px] text-[var(--hw-muted)]">
        A short snapshot of what I&apos;m currently focused on. Inspired by{" "}
        <a
          href="https://nownownow.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="hw-link"
        >
          /now pages
        </a>
        .
      </p>

      <div className="space-y-7 text-[15px] leading-relaxed">
        <section>
          <h2 className="mb-2 text-[17px] font-bold underline underline-offset-4 decoration-[var(--hw-accent-bright)]">
            Building
          </h2>
          <ul className="space-y-1.5 pl-4 list-disc">
            <li>
              Contract software engineering at{" "}
              <a
                href="https://beaglecorp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link"
              >
                Beagle Corporation
              </a>{" "}
              (production data pipelines &amp; AI-assisted automation for Rival).
            </li>
            <li>
              Storage &amp; networking toys in Go:{" "}
              <a
                href="https://github.com/SamarthSRao/Wal-Kv"
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link"
              >
                Wal-Kv
              </a>
              ,{" "}
              <a
                href="https://github.com/SamarthSRao/tcp_next"
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link"
              >
                tcp_next
              </a>
              , and{" "}
              <a
                href="https://github.com/SamarthSRao/reactorDb"
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link"
              >
                reactorDb
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-[17px] font-bold underline underline-offset-4 decoration-[var(--hw-accent-bright)]">
            Reading
          </h2>
          <ul className="space-y-1.5 pl-4 list-disc">
            {reading.map((book) => (
              <li key={book.isbn}>
                <strong>{book.title}</strong> —{" "}
                <span className="text-[var(--hw-muted)]">{book.author}</span>
              </li>
            ))}
            <li>
              <strong>The Phoenix Project</strong>{" "}
              <span className="text-[var(--hw-muted)]">· Gene Kim et al.</span>
            </li>
          </ul>
          <p className="mt-2.5 text-[13.5px]">
            See the full{" "}
            <Link href="/shelf" className="hw-link">
              3D reading shelf →
            </Link>
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-[17px] font-bold underline underline-offset-4 decoration-[var(--hw-accent-bright)]">
            Exploring
          </h2>
          <p className="text-[var(--hw-ink)]/90">
            Distributed systems failure modes, crash recovery, write-ahead log
            durability, Postgres wire protocol internals, and small-web indie
            sites that feel personal instead of templated.
          </p>
        </section>
      </div>
    </HackerShell>
  );
}

