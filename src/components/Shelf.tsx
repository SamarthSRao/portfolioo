"use client";

import { useState } from "react";
import HackerShell from "@/components/hacker/HackerShell";
import { books, type Book } from "./Books";
import { playSfx } from "@/lib/sound";

export default function Shelf() {
  const [selected, setSelected] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const statuses = ["all", "Reading", "Completed", "On the shelf"];
  const visible =
    statusFilter === "all"
      ? books
      : books.filter((b) => b.status === statusFilter);

  return (
    <HackerShell parent={{ href: "/", label: "home" }} updated={`${books.length} books`}>
      <h1 className="hw-pixel-heading mb-2">books</h1>
      <p className="mb-4 text-[13px] text-[var(--hw-muted)]">
        Books I&apos;m reading, finished, or keep nearby.
      </p>

      <div className="mb-5 flex flex-wrap items-center gap-3 text-xs">
        {statuses.map((s) => {
          const active = statusFilter === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => {
                playSfx("tick");
                setStatusFilter(s);
              }}
              className="cursor-pointer px-1.5 py-0.5 rounded-[3px]"
              style={{
                backgroundColor: active ? "var(--hw-link-hover-bg)" : "transparent",
                color: active ? "var(--hw-link-hover-ink)" : "var(--hw-link)",
              }}
            >
              {s.toLowerCase()}
            </button>
          );
        })}
      </div>

      <ul className="space-y-3 list-none pl-0">
        {visible.map((book: Book) => {
          const isOpen = selected === book.isbn;
          const isReading = book.status === "Reading";
          return (
            <li
              key={book.isbn}
              className="border-b border-[var(--hw-line)] pb-3 text-[13.5px]"
            >
              <button
                type="button"
                onClick={() => {
                  playSfx("toggle");
                  setSelected((curr) => (curr === book.isbn ? null : book.isbn));
                }}
                className="flex w-full items-baseline justify-between gap-3 text-left cursor-pointer group"
              >
                <span className="flex items-baseline gap-2.5 min-w-0">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-[2px] border border-[var(--hw-line)]"
                    style={{ backgroundColor: book.spine }}
                    aria-hidden="true"
                  />
                  <span className="hw-link truncate font-medium">
                    {book.title}
                  </span>
                  <span className="hidden sm:inline shrink-0 text-xs text-[var(--hw-subtle)]">
                    · {book.author}
                  </span>
                </span>

                <span
                  className="shrink-0 rounded-[3px] px-1.5 py-0.5 text-[10.5px]"
                  style={{
                    backgroundColor: isReading ? "var(--hw-tag-bg)" : "transparent",
                    color: isReading ? "var(--hw-tag-ink)" : "var(--hw-subtle)",
                  }}
                >
                  {book.status.toLowerCase()}
                </span>
              </button>

              {isOpen && (
                <div className="mt-2 pl-5 text-xs leading-relaxed text-[var(--hw-muted)]">
                  <p className="sm:hidden mb-1 text-[var(--hw-subtle)]">by {book.author}</p>
                  <p>{book.description}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </HackerShell>
  );
}
