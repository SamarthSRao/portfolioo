import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import { projects } from "@/config/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend services, storage engines, proxies, and experiments by Samarth S Rao.",
};

export default function ProjectsPage() {
  return (
    <HackerShell parent={{ href: "/", label: "home" }} updated="2026">
      <h1 className="hw-pixel-heading mb-1">projects</h1>
      <p className="mb-6 text-sm text-[var(--hw-muted)]">
        selected experiments and things i&apos;ve built
      </p>

      <div className="divide-y divide-[var(--hw-line)] border-b border-[var(--hw-line)]">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block py-3.5 no-underline"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="hw-link text-sm font-medium">
                  {project.title.toLowerCase()}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[var(--hw-muted)]">
                  {project.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 pt-0.5 text-xs tabular-nums">
                {project.stars && (
                  <span
                    className="rounded-[2px] px-1.5 py-0.5 text-[11px]"
                    style={{
                      backgroundColor: "var(--hw-tag-bg)",
                      color: "var(--hw-tag-ink)",
                    }}
                  >
                    {project.stars.toLowerCase()}
                  </span>
                )}
                <span className="text-[var(--hw-subtle)]">2026</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </HackerShell>
  );
}
