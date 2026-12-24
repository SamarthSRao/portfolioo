import Link from "next/link";
import HackerShell from "@/components/hacker/HackerShell";
import { VIDEO_RESUME } from "@/config/site";
import { getAllWeeknotes } from "@/lib/weeknotes";

function formatShortNumeric(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

export default function HomePage() {
  const recentPosts = getAllWeeknotes().slice(0, 4);
  return (
    <HackerShell>
      <section className="flex flex-col gap-2.5">
        {/* Compact Video Resume slot first */}
        <div className="mb-2">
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
            <div className="flex items-center justify-between gap-3 rounded-[4px] border border-[var(--hw-line)] bg-[var(--hw-bg-elev)] px-3.5 py-2.5 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--hw-accent)] text-[10px] text-[var(--hw-accent)]"
                  aria-hidden="true"
                >
                  ▶
                </span>
                <span className="text-xs font-medium text-[var(--hw-ink)]">
                  {VIDEO_RESUME.title}
                </span>
              </div>
              <span className="text-[11px] text-[var(--hw-subtle)]">
                {VIDEO_RESUME.subtitle}
              </span>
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

        {/* Suggested / Recent Writing (rycerz.es style) */}
        <div className="mt-8">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-base font-medium tracking-tight text-[var(--hw-ink)]">
              recent writing
            </h2>
            <Link href="/weeknotes" className="hw-link-quiet text-xs">
              all posts →
            </Link>
          </div>
          <div className="flex flex-col divide-y divide-[var(--hw-line)]">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/weeknotes/${post.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-1 py-3.5 no-underline"
              >
                <span className="min-w-0 text-sm leading-5 font-medium text-[var(--hw-ink)] transition-colors group-hover:text-[var(--hw-accent)]">
                  {post.title}
                </span>
                <span className="pt-0.5 text-xs tabular-nums text-[var(--hw-subtle)]">
                  {formatShortNumeric(post.date)}
                </span>
                {post.summary && (
                  <p className="min-w-0 text-xs leading-4 text-[var(--hw-muted)] transition-colors group-hover:text-[var(--hw-ink)]">
                    {post.summary}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </HackerShell>
  );
}
