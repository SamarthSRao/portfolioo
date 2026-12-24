"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NowPlayingBar from "./NowPlayingBar";
import CommandPalette from "./CommandPalette";
import { EMAIL, GITHUB_URL, X_URL } from "@/config/site";
import { SFX_STORAGE_KEY, playSfx } from "@/lib/sound";

type HackerShellProps = {
  children: React.ReactNode;
  parent?: { href: string; label?: string };
  updated?: string;
};

const NAV_LINKS = [
  { href: "/", label: "home" },
  { href: "/work", label: "work" },
  { href: "/projects", label: "projects" },
  { href: "/weeknotes", label: "blog" },
  { href: "/resume", label: "resume" },
  { href: "/shelf", label: "books" },
];

export default function HackerShell({
  children,
  parent,
  updated,
}: HackerShellProps) {
  const pathname = usePathname();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    setSfxEnabled(html.getAttribute("data-sfx") !== "off");

    try {
      if (localStorage.getItem(SFX_STORAGE_KEY) === "off") {
        html.setAttribute("data-sfx", "off");
        setSfxEnabled(false);
      }
    } catch {
      // ignore
    }
  }, []);

  // Tactile Web Audio click sounds on interactive elements
  useEffect(() => {
    const selector = "a, button, summary, [role='button']";
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(selector)) return;
      playSfx("press");
    };
    const onPointerUp = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(selector)) return;
      playSfx("release");
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  // Global Ctrl+K / Cmd+K Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playSfx("toggle");
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.removeAttribute("data-sfx");
        playSfx("toggle", true);
      } else {
        document.documentElement.setAttribute("data-sfx", "off");
      }
      try {
        localStorage.setItem(SFX_STORAGE_KEY, next ? "on" : "off");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="hw-shell relative min-h-[100dvh] flex flex-col">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6">
        {/* Borderless right-aligned frosted-glass header */}
        <header
          className="sticky top-0 z-50 -mx-6 mb-4 flex items-center px-6 pt-5 pb-2 backdrop-blur-md"
          style={{
            backgroundColor: "color-mix(in srgb, var(--hw-bg) 78%, transparent)",
          }}
        >
          <nav aria-label="Primary" className="flex w-full items-center justify-end">
            <ul className="flex flex-wrap items-center justify-end gap-4 text-xs tracking-wide list-none p-0 m-0">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="hw-link-quiet pb-0.5 no-underline"
                      style={{
                        color: active ? "var(--hw-accent)" : undefined,
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        <main className="flex flex-1 flex-col py-2">
          {(parent || updated) && (
            <div className="mb-4 flex items-center justify-between text-xs text-[var(--hw-subtle)]">
              {parent ? (
                <Link href={parent.href} className="hw-link-quiet">
                  ← {parent.label ?? "back"}
                </Link>
              ) : (
                <span />
              )}
              {updated && <time>{updated}</time>}
            </div>
          )}

          {children}
        </main>

        <footer className="mt-10 border-t border-[var(--hw-line)] py-6 text-[11px] tracking-wide text-[var(--hw-subtle)] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} samarth</span>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-link-quiet"
            >
              x/twtr
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-link-quiet"
            >
              github
            </a>
            <a href={`mailto:${EMAIL}`} className="hw-link-quiet">
              email
            </a>
            <a href="/rss.xml" className="hw-link-quiet">
              rss
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSfx}
              className="hw-link-quiet cursor-pointer"
            >
              sfx:{sfxEnabled ? "on" : "off"}
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx("toggle");
                setPaletteOpen(true);
              }}
              className="hw-link-quiet cursor-pointer"
            >
              ⌘K
            </button>
          </div>
        </footer>
      </div>

      <NowPlayingBar />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        sfxEnabled={sfxEnabled}
        onToggleSfx={toggleSfx}
      />
    </div>
  );
}
