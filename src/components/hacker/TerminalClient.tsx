"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { EVENTS, WEEKNOTES } from "@/config/garden";
import { projects } from "@/config/content";
import { EMAIL, GITHUB_URL, SITE_LOCATION, X_URL } from "@/config/site";

type Line = { id: number; kind: "input" | "output" | "accent" | "error"; text: string };

const BOOT_LINES: Line[] = [
  { id: 1, kind: "accent", text: "**** SAMARTH-64 BASIC V2 ****" },
  { id: 2, kind: "output", text: "64K RAM SYSTEM  38911 BASIC BYTES FREE" },
  { id: 3, kind: "output", text: "READY.  TYPE HELP FOR COMMANDS." },
];

export default function TerminalClient() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>(BOOT_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const nextId = useRef(10);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [lines]);

  const push = (entries: Omit<Line, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    push([{ kind: "input", text: `> ${trimmed}` }]);
    if (!trimmed) return;

    setHistory((h) => [...h, trimmed]);
    setHistIdx(-1);

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(" ");

    switch (cmd) {
      case "help":
      case "?":
        push([
          { kind: "accent", text: "COMMANDS:" },
          { kind: "output", text: "  whoami          about samarth" },
          { kind: "output", text: "  ls              list wiki routes" },
          { kind: "output", text: "  weeknotes       list latest weeknotes" },
          { kind: "output", text: "  cat <slug>      read a weeknote inline (e.g. cat 2026-W52)" },
          { kind: "output", text: "  events          list events" },
          { kind: "output", text: "  projects        list backend & systems repos" },
          { kind: "output", text: "  open <route>    navigate (events, weeknotes, shelf...)" },
          { kind: "output", text: "  contact         email & links" },
          { kind: "output", text: "  clear           clear screen" },
        ]);
        break;
      case "whoami":
        push([
          { kind: "accent", text: `samarth s rao (${SITE_LOCATION})` },
          {
            kind: "output",
            text: "backend developer & systems tinkerer. currently learning distributed systems & database internals.",
          },
          { kind: "output", text: "now: contract software engineer @ Beagle Corporation (Rival)." },
        ]);
        break;
      case "ls":
      case "list":
        push([
          { kind: "output", text: "weeknotes/   events      projects    now" },
          { kind: "output", text: "notes/       uses        books       desktop" },
          { kind: "output", text: "terminal     rss.xml" },
        ]);
        break;
      case "weeknotes":
        push(
          WEEKNOTES.map((w) => ({
            kind: "output" as const,
            text: `  (${w.week}) ${w.title}  [${w.slug}]`,
          }))
        );
        break;
      case "cat": {
        const target = WEEKNOTES.find(
          (w) => w.slug.toLowerCase() === arg.toLowerCase()
        );
        if (!target) {
          push([
            {
              kind: "error",
              text: `?FILE NOT FOUND: ${arg || "(missing slug)"} — try: cat ${WEEKNOTES[0].slug}`,
            },
          ]);
        } else {
          push([
            { kind: "accent", text: `(${target.week}) ${target.title} — ${target.date}` },
            ...target.body.map((p) => ({ kind: "output" as const, text: p })),
          ]);
        }
        break;
      }
      case "events":
        push(
          EVENTS.map((e) => ({
            kind: "output" as const,
            text: `  [${e.status}] ${e.title} — ${e.date} (${e.location})`,
          }))
        );
        break;
      case "projects":
        push(
          projects.map((p) => ({
            kind: "output" as const,
            text: `  ${p.title.padEnd(18, " ")} ${p.tags.slice(0, 3).join(", ")}`,
          }))
        );
        break;
      case "contact":
        push([
          { kind: "output", text: `  email   : ${EMAIL}` },
          { kind: "output", text: `  github  : ${GITHUB_URL}` },
          { kind: "output", text: `  x       : ${X_URL}` },
        ]);
        break;
      case "open": {
        const clean = arg.replace(/^\/+/, "").toLowerCase();
        const allowed = ["", "home", "weeknotes", "events", "projects", "work", "resume", "now", "notes", "uses", "shelf", "terminal"];
        if (allowed.includes(clean)) {
          const dest = clean === "" || clean === "home" ? "/" : `/${clean}`;
          push([{ kind: "accent", text: `LOADING ${dest.toUpperCase()}...` }]);
          router.push(dest);
        } else {
          push([{ kind: "error", text: `?UNKNOWN ROUTE: ${arg}` }]);
        }
        break;
      }
      case "clear":
      case "cls":
        setLines(BOOT_LINES);
        break;
      default:
        push([
          { kind: "error", text: `?SYNTAX ERROR: ${cmdRaw}. TYPE HELP.` },
        ]);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input;
    setInput("");
    runCommand(val);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx === -1) return;
      const next = histIdx + 1;
      if (next >= history.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div>
      <h1 className="hw-pixel-heading mb-4 text-[34px] leading-none sm:text-[42px]">
        terminal
      </h1>

      <div
        className="hw-box p-4 text-[13.5px] leading-relaxed cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
          {lines.map((line) => (
            <pre
              key={line.id}
              className="whitespace-pre-wrap break-words font-inherit m-0"
              style={{
                fontFamily: "inherit",
                color:
                  line.kind === "accent"
                    ? "var(--hw-accent-bright)"
                    : line.kind === "error"
                    ? "var(--hw-red)"
                    : line.kind === "input"
                    ? "var(--hw-yellow)"
                    : "var(--hw-ink)",
              }}
            >
              {line.text}
            </pre>
          ))}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={onSubmit} className="mt-3 flex items-center gap-2 border-t border-[var(--hw-rule)] pt-2.5">
          <span style={{ color: "var(--hw-accent-bright)" }}>&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="type help"
            autoFocus
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="w-full bg-transparent text-[var(--hw-ink)] placeholder:text-[var(--hw-subtle)] focus:outline-none"
          />
        </form>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
        {["help", "whoami", "weeknotes", "events", "projects"].map(
          (chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="border border-[var(--hw-rule)] px-2 py-0.5 text-[var(--hw-muted)] hover:border-[var(--hw-accent-bright)] hover:text-white cursor-pointer"
            >
              {chip}
            </button>
          )
        )}
      </div>
    </div>
  );
}

