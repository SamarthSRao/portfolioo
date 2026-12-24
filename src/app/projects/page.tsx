import type { Metadata } from "next";
import Link from "next/link";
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
      <p className="mb-5 text-sm text-[var(--hw-muted)]">
        selected experiments and things i&apos;ve built
      </p>

      <div className="flex flex-col divide-y divide-[var(--hw-line)]">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-4 no-underline"
          >
            <h2 className="min-w-0 text-sm leading-5 font-medium text-[var(--hw-ink)] transition-colors group-hover:text-[var(--hw-accent)]">
              {project.title.toLowerCase()}
            </h2>
            <div className="flex items-center gap-3 pt-0.5 text-xs tabular-nums text-[var(--hw-subtle)]">
              {project.stars && (
                <span
                  className="px-1.5 text-[11px]"
                  style={{
                    backgroundColor: "var(--hw-tag-bg)",
                    color: "var(--hw-tag-ink)",
                  }}
                >
                  {project.stars.toLowerCase()}
                </span>
              )}
              <span>{project.date}</span>
            </div>
            <p className="min-w-0 text-xs leading-4 text-[var(--hw-muted)] transition-colors group-hover:text-[var(--hw-ink)]">
              {project.description}
            </p>
          </Link>
        ))}
      </div>
    </HackerShell>
  );
}
