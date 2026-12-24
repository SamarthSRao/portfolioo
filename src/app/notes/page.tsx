import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import { NOTES_LINKS } from "@/config/garden";

export const metadata: Metadata = {
  title: "notes/",
  description: "Writing, blog links, and worth-reading bookmarks.",
};

export default function NotesPage() {
  return (
    <HackerShell parent={{ href: "/", label: "Home" }}>
      <h1 className="hw-pixel-heading mb-4 text-[34px] leading-none sm:text-[42px]">
        notes/
      </h1>

      <p className="mb-7 text-[14.5px] text-[var(--hw-muted)]">
        External blogs, reference repos, and links worth keeping around.
      </p>

      <ul className="space-y-4 pl-0 list-none">
        {NOTES_LINKS.map((item) => (
          <li key={item.slug} className="border-b border-[var(--hw-rule)]/50 pb-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="hw-link text-[15px] font-bold"
              >
                {item.title}
              </a>
              <span className="text-[12px] text-[var(--hw-muted)]">
                [{item.tag}] · {item.date}
              </span>
            </div>
            <p className="mt-1 text-[13.5px] text-[var(--hw-muted)]">
              {item.summary}
            </p>
          </li>
        ))}
      </ul>
    </HackerShell>
  );
}

