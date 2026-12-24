"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EVENTS, WEEKNOTES } from "@/config/garden";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, X_URL } from "@/config/site";
import { playSfx } from "@/lib/sound";

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
  sfxEnabled,
  onToggleSfx,
}: {
  open: boolean;
  onClose: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => () => {
      onClose();
      router.push(href);
    };
    const ext = (href: string) => () => {
      onClose();
      window.open(href, "_blank", "noopener,noreferrer");
    };

    const pages: PaletteItem[] = [
      { id: "p-home", group: "pages", label: "/", hint: "home", run: go("/") },
      { id: "p-work", group: "pages", label: "/work", hint: "experience", run: go("/work") },
      { id: "p-pr", group: "pages", label: "/projects", hint: "shipped & wip", run: go("/projects") },
      { id: "p-wn", group: "pages", label: "/weeknotes", hint: "blog / logs", run: go("/weeknotes") },
      { id: "p-res", group: "pages", label: "/resume", hint: "cv & skills", run: go("/resume") },
      { id: "p-notes", group: "pages", label: "/notes", hint: "writing & links", run: go("/notes") },
      { id: "p-ev", group: "pages", label: "/events", hint: "meetups & talks", run: go("/events") },
      { id: "p-now", group: "pages", label: "/now", hint: "current focus", run: go("/now") },
      { id: "p-uses", group: "pages", label: "/uses", hint: "stack & tools", run: go("/uses") },
      { id: "p-shelf", group: "pages", label: "/shelf", hint: "books", run: go("/shelf") },
      { id: "p-term", group: "pages", label: "/terminal", hint: "prompt", run: go("/terminal") },
      { id: "p-rss", group: "pages", label: "/rss.xml", hint: "rss feed", run: ext("/rss.xml") },
    ];

    const weeknotes: PaletteItem[] = WEEKNOTES.map((w) => ({
      id: `w-${w.slug}`,
      group: "weeknotes",
      label: `(${w.week}) ${w.title}`,
      hint: w.date,
      run: go(`/weeknotes/${w.slug}`),
    }));

    const events: PaletteItem[] = EVENTS.map((e) => ({
      id: `e-${e.id}`,
      group: "events",
      label: e.title,
      hint: e.date,
      run: go(`/events#${e.id}`),
    }));

    const actions: PaletteItem[] = [
      {
        id: "a-sfx",
        group: "sound",
        label: `click sounds: ${sfxEnabled ? "off" : "on"}`,
        hint: "toggle sfx",
        run: () => {
          onToggleSfx();
          onClose();
        },
      },
      { id: "x-gh", group: "links", label: "github/SamarthSRao", hint: "external", run: ext(GITHUB_URL) },
      { id: "x-x", group: "links", label: "x/@Samarthssrao", hint: "external", run: ext(X_URL) },
      { id: "x-li", group: "links", label: "linkedin/samarth-s-rao", hint: "external", run: ext(LINKEDIN_URL) },
      { id: "x-em", group: "links", label: EMAIL, hint: "mailto", run: ext(`mailto:${EMAIL}`) },
    ];

    return [...pages, ...weeknotes, ...events, ...actions];
  }, [onClose, onToggleSfx, router, sfxEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        playSfx("release");
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        playSfx("tick");
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        playSfx("tick");
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        playSfx("press");
        filtered[activeIdx]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-[12vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="hw-mono w-full max-w-[540px] border border-[var(--hw-line)] bg-[var(--hw-sidebar)] text-[var(--hw-ink)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--hw-line)] px-3 py-2.5 text-sm">
          <span className="text-[var(--hw-muted)]">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="jump to page, weeknote, event, or theme..."
            className="w-full bg-transparent text-[var(--hw-ink)] placeholder:text-[var(--hw-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 border border-[var(--hw-line)] px-1.5 py-0.5 text-[10px] text-[var(--hw-muted)] hover:text-[var(--hw-ink)] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <ul className="max-h-[340px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <li className="px-3 py-4 text-xs text-[var(--hw-subtle)]">
              no match for &ldquo;{query}&rdquo;
            </li>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={item.run}
                    className="flex w-full items-center justify-between gap-3 px-2.5 py-1.5 text-left text-[13px] cursor-pointer"
                    style={{
                      backgroundColor: selected ? "var(--hw-ink)" : "transparent",
                      color: selected ? "var(--hw-bg)" : "var(--hw-ink)",
                    }}
                  >
                    <span className="truncate">
                      <span className="mr-2 text-[10px] uppercase opacity-60">
                        [{item.group}]
                      </span>
                      {item.label}
                    </span>
                    {item.hint && (
                      <span className="shrink-0 text-[11px] opacity-65">{item.hint}</span>
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[var(--hw-line)] px-3 py-1.5 text-[10px] text-[var(--hw-subtle)]">
          <span>↑↓ move · enter open · esc close</span>
          <span>ctrl+k</span>
        </div>
      </div>
    </div>
  );
}
