import type { Metadata } from "next";
import Link from "next/link";
import HackerShell from "@/components/hacker/HackerShell";
import { experiences } from "@/config/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Work experience and engineering roles.",
};

export default function WorkPage() {
  return (
    <HackerShell parent={{ href: "/", label: "home" }} updated="2026">
      <h1 className="hw-pixel-heading mb-4">work</h1>

      <div className="space-y-5">
        {experiences.map((exp) => (
          <div
            key={exp.company}
            className="border-b border-[var(--hw-line)] pb-4 text-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="font-semibold text-[var(--hw-ink)]">
                  {exp.role}
                </span>{" "}
                <span className="text-[var(--hw-muted)]">@</span>{" "}
                {exp.link ? (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hw-link"
                  >
                    {exp.company}
                  </a>
                ) : (
                  <span className="font-medium">{exp.company}</span>
                )}
              </div>
              <span className="text-xs text-[var(--hw-subtle)]">
                {exp.period}
              </span>
            </div>

            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--hw-muted)]">
              {exp.description}
            </p>

            <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-[3px] px-1.5 py-0.5"
                  style={{
                    backgroundColor: "var(--hw-tag-bg)",
                    color: "var(--hw-tag-ink)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-[var(--hw-muted)]">
        also see{" "}
        <Link href="/events" className="hw-link">
          events
        </Link>{" "}
        and{" "}
        <Link href="/resume" className="hw-link">
          resume
        </Link>
        .
      </p>
    </HackerShell>
  );
}

