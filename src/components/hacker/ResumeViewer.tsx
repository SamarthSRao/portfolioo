"use client";

import { useState } from "react";
import { experiences, projects } from "@/config/content";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, X_URL } from "@/config/site";
import { playSfx } from "@/lib/sound";

const SKILL_GROUPS = [
  {
    label: "backend",
    items: ["RESTful APIs", "Microservices", "gRPC", "JWT", "OAuth2", "WebSockets"],
  },
  {
    label: "languages",
    items: ["Go", "Java", "TypeScript", "JavaScript", "SQL", "Python"],
  },
  {
    label: "infra",
    items: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "Docker", "Linux/Shell"],
  },
];

export default function ResumeViewer() {
  const [zoom, setZoom] = useState<"fit" | "compact">("fit");

  return (
    <div>
      {/* Viewer Controls */}
      <div className="print:hidden mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="hw-pixel-heading">resume</h1>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              playSfx("tick");
              setZoom((z) => (z === "fit" ? "compact" : "fit"));
            }}
            className="hw-link-quiet cursor-pointer"
          >
            [{zoom === "fit" ? "compact" : "comfortable"}]
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx("toggle");
              window.print();
            }}
            className="hw-link cursor-pointer"
          >
            print / save pdf
          </button>
          <a href="/resume.docx" download className="hw-link">
            download .docx ↓
          </a>
        </div>
      </div>

      {/* Framed Resume Document Sheet */}
      <article
        className={`resume-sheet rounded-[4px] border border-[var(--hw-line)] bg-white shadow-[0_2px_14px_rgba(0,0,0,0.04)] ${
          zoom === "compact" ? "p-5 text-[12px]" : "p-6 sm:p-8 text-[12.5px]"
        }`}
      >
        {/* Document Header */}
        <header className="border-b border-[var(--hw-line)] pb-4 mb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold tracking-tight text-[var(--hw-ink)]">
              Samarth S Rao
            </h2>
            <span className="text-xs text-[var(--hw-muted)]">
              Bengaluru, India
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--hw-accent)]">
            Backend Developer · Distributed Systems · Storage &amp; APIs
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[var(--hw-muted)]">
            <a href={`mailto:${EMAIL}`} className="hw-link-quiet">
              {EMAIL}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-link-quiet"
            >
              github.com/SamarthSRao
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-link-quiet"
            >
              linkedin
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-link-quiet"
            >
              @Samarthssrao
            </a>
          </div>
        </header>

        {/* Experience */}
        <section className="mb-5">
          <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--hw-accent)]">
            Experience
          </h3>
          <div className="space-y-3.5">
            {experiences.map((exp) => (
              <div key={exp.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[var(--hw-ink)]">
                    {exp.role} — {exp.company}
                  </span>
                  <span className="text-[11px] text-[var(--hw-subtle)]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 space-y-1 list-none pl-0 text-[var(--hw-muted)]">
                  {(exp.points ?? [exp.description]).map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      <span className="mr-2 text-[var(--hw-subtle)]">-</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-5">
          <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--hw-accent)]">
            Selected Projects
          </h3>
          <div className="space-y-2.5">
            {projects.slice(0, 6).map((p) => (
              <div key={p.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hw-link font-semibold"
                  >
                    {p.title}
                  </a>
                  <span className="text-[11px] text-[var(--hw-subtle)]">
                    {p.tags.slice(0, 3).join(" · ")}
                  </span>
                </div>
                <p className="mt-0.5 text-[var(--hw-muted)] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--hw-accent)]">
            Skills
          </h3>
          <div className="space-y-1">
            {SKILL_GROUPS.map((g) => (
              <div key={g.label} className="flex flex-wrap gap-2">
                <span className="w-20 shrink-0 text-[var(--hw-subtle)]">
                  {g.label}:
                </span>
                <span className="text-[var(--hw-ink)]">
                  {g.items.join(" · ")}
                </span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}

