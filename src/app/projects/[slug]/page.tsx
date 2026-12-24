import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HackerShell from "@/components/hacker/HackerShell";
import { projects } from "@/config/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title.toLowerCase(),
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <HackerShell parent={{ href: "/projects", label: "projects" }}>
      <article className="flex flex-col">
        <div className="border-t border-[var(--hw-line)] pt-5 pb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--hw-ink)]">
            {project.title.toLowerCase()}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--hw-muted)]">
            {project.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-[var(--hw-line)] py-4 text-xs sm:grid-cols-3">
          <div>
            <div className="mb-1 text-[10.5px] uppercase tracking-wider text-[var(--hw-subtle)]">
              links
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link"
              >
                {project.linkLabel ?? "repo"}
              </a>
            </div>
          </div>

          <div>
            <div className="mb-1 text-[10.5px] uppercase tracking-wider text-[var(--hw-subtle)]">
              date
            </div>
            <div className="tabular-nums text-[var(--hw-ink)]">{project.date}</div>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <div className="mb-1 text-[10.5px] uppercase tracking-wider text-[var(--hw-subtle)]">
              stack
            </div>
            <div className="text-[var(--hw-muted)]">
              {project.tags.map((t) => t.toLowerCase()).join(" · ")}
            </div>
          </div>
        </div>

        <section className="space-y-3 border-t border-[var(--hw-line)] pt-5 text-sm leading-relaxed text-[var(--hw-ink)]">
          {project.overview.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </section>

        <section className="mt-7">
          <h2 className="mb-3 text-base font-semibold tracking-tight text-[var(--hw-ink)]">
            specs &amp; benchmarks
          </h2>
          <div className="divide-y divide-[var(--hw-line)] border-y border-[var(--hw-line)]">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col justify-between gap-1 py-2.5 text-xs sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="text-[var(--hw-muted)]">{spec.label}</span>
                <div className="flex flex-wrap items-baseline gap-2 sm:text-right">
                  <span className="font-medium text-[var(--hw-accent)]">
                    {spec.value}
                  </span>
                  {spec.note && (
                    <span className="text-[11px] text-[var(--hw-subtle)]">
                      ({spec.note})
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {project.notes && project.notes.length > 0 && (
          <section className="mt-7">
            <h2 className="mb-2.5 text-base font-semibold tracking-tight text-[var(--hw-ink)]">
              implementation notes
            </h2>
            <ul className="m-0 list-none space-y-2 p-0 text-xs leading-relaxed text-[var(--hw-muted)]">
              {project.notes.map((note, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-[var(--hw-accent)]">-</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </HackerShell>
  );
}

