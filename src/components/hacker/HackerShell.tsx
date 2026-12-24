"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import NowPlayingBar from "./NowPlayingBar";
import CommandPalette from "./CommandPalette";
import DitherField from "./DitherField";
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
  { href: "/notes", label: "notes" },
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
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [clipInset, setClipInset] = useState(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLElement | null>(null);

  // Clip scrolled content at the header's bottom edge so the transparent header
  // lets the dithered background show through without overlapping scrolled text.
  useEffect(() => {
    const measure = () => {
      if (!headerRef.current || !contentRef.current) {
        setClipInset(0);
        return;
      }
      const inset =
        headerRef.current.getBoundingClientRect().bottom -
        contentRef.current.getBoundingClientRect().top;
      const next = Math.max(0, Math.round(inset));
      setClipInset((prev) => (prev === next ? prev : next));
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    if (headerRef.current) ro.observe(headerRef.current);

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    setSfxEnabled(html.getAttribute("data-sfx") !== "off");

    try {
      if (localStorage.getItem(SFX_STORAGE_KEY) === "off") {
        html.setAttribute("data-sfx", "off");
        setSfxEnabled(false);
      }
      const savedTheme = localStorage.getItem("sam-theme");
      if (savedTheme === "light") {
        html.setAttribute("data-theme", "light");
        setTheme("light");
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

  const toggleTheme = () => {
    playSfx("toggle");
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      if (next === "light") {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("sam-theme", next);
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

  const showBackground = pathname === "/";

  return (
    <div className="hw-shell relative min-h-[100dvh] flex flex-col">
      {showBackground && <DitherField />}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6">
        {/* Transparent header so the dithered canvas shows straight through */}
        <header
          ref={headerRef}
          className="sticky top-0 z-50 -mx-6 mb-8 flex items-center bg-transparent px-6 pt-6 pb-2"
        >
          <nav aria-label="Primary" className="flex w-full items-center justify-end gap-5 text-xs">
            <ul className="flex flex-wrap items-center justify-end gap-5 text-xs tracking-wide list-none p-0 m-0">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="border-b border-transparent pb-1 tracking-wide text-[var(--hw-muted)] transition-colors hover:border-[var(--hw-accent)]/50 hover:text-[var(--hw-ink)] no-underline"
                      style={{
                        color: active ? "var(--hw-ink)" : undefined,
                        borderBottomColor: active ? "rgba(203, 166, 247, 0.5)" : undefined,
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="ml-1 flex items-center justify-center pb-1 text-[var(--hw-muted)] transition-colors hover:text-[var(--hw-ink)] cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </header>

        <main
          ref={contentRef}
          className="flex flex-1 flex-col py-1"
          style={{
            clipPath: clipInset > 0 ? `inset(${clipInset}px -24px 0 -24px)` : undefined,
          }}
        >
          {(parent || updated) && (
            <div className="mb-3 flex items-center justify-between text-xs text-[var(--hw-subtle)]">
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
