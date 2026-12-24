import Link from "next/link";
import HackerShell from "@/components/hacker/HackerShell";
import { VIDEO_RESUME } from "@/config/site";

export default function HomePage() {
  return (
    <HackerShell>
      <section className="flex flex-col gap-2.5">
        {/* Compact Video Resume slot first */}
        <div className="mb-3">
          {VIDEO_RESUME.src ? (
            <div className="overflow-hidden rounded-[4px] border border-[var(--hw-rule)] bg-black">
              <video
                src={VIDEO_RESUME.src}
                poster={VIDEO_RESUME.poster || undefined}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex h-36 w-full flex-col items-center justify-center rounded-[4px] border border-dashed border-[var(--hw-rule)] bg-[var(--hw-bg-alt)] px-4 text-center">
              <div
                className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--hw-accent)] text-[11px] text-[var(--hw-accent)]"
                aria-hidden="true"
              >
                ▶
              </div>
              <p className="text-xs font-medium text-[var(--hw-ink)]">
                {VIDEO_RESUME.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--hw-subtle)]">
                {VIDEO_RESUME.subtitle}
              </p>
            </div>
          )}
        </div>

        <h1 className="text-2xl leading-8 font-semibold tracking-tight text-[var(--hw-ink)]">
          samarth
        </h1>

        <p className="text-sm leading-5 text-[var(--hw-muted)]">
          backend developer · bengaluru, india
        </p>

        <p className="text-sm leading-6">
          hey, i am sam — love to{" "}
          <a
            href="http://www.catb.org/~esr/faqs/hacker-howto.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hw-link"
          >
            hack
          </a>{" "}
          and{" "}
          <a
            href="https://nadh.in/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="hw-link"
          >
            tinker
          </a>
          . i love systems, infra, and mainly databases, sometimes dabbling in
          vibecoding uis also for fun. i believe in the art of computation, and
          thinking in systems.
        </p>

        <p className="text-sm leading-6">
          currently doing contract engineering @{" "}
          <a
            href="https://beaglecorp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hw-link"
          >
            beagle corp
          </a>{" "}
          <span className="text-[var(--hw-subtle)]">
            (rival data pipelines) · prev @ surya fintech
          </span>
        </p>

        <p className="text-sm leading-6">
          see{" "}
          <Link href="/work" className="hw-link">
            work
          </Link>
          ,{" "}
          <Link href="/projects" className="hw-link">
            projects
          </Link>
          ,{" "}
          <Link href="/weeknotes" className="hw-link">
            blog
          </Link>
          ,{" "}
          <Link href="/resume" className="hw-link">
            resume
          </Link>
          , or{" "}
          <Link href="/shelf" className="hw-link">
            books
          </Link>
          .
        </p>
      </section>
    </HackerShell>
  );
}
