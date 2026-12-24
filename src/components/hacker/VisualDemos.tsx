"use client";

import { useState } from "react";
import { playSfx } from "@/lib/sound";

type Tab = "blocks" | "pages" | "buffer" | "btree";

function BlocksTab() {
  const [selectedBlock, setSelectedBlock] = useState<0 | 1>(0);
  const [oDirect, setODirect] = useState(true);

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--hw-muted)]">
          512B hardware sectors → 4KB OS blocks → 8KB DBMS pages
        </span>
        <button
          type="button"
          onClick={() => {
            playSfx("tick");
            setODirect((v) => !v);
          }}
          className="cursor-pointer rounded-[3px] border border-[var(--hw-rule)] px-2 py-0.5 text-[11px] text-[var(--hw-accent)]"
        >
          O_DIRECT: {oDirect ? "ON (bypass OS cache)" : "OFF (double caching)"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map((blk) => (
          <button
            key={blk}
            type="button"
            onClick={() => {
              playSfx("tick");
              setSelectedBlock(blk as 0 | 1);
            }}
            className="cursor-pointer rounded-[3px] border p-2.5 text-left transition-colors"
            style={{
              borderColor: selectedBlock === blk ? "var(--hw-accent)" : "var(--hw-line)",
              backgroundColor: selectedBlock === blk ? "var(--hw-tag-bg)" : "transparent",
            }}
          >
            <div className="font-medium text-[var(--hw-ink)]">
              Block {blk} (4 KB)
            </div>
            <div className="mt-1 grid grid-cols-4 gap-1 text-[10px] text-[var(--hw-muted)]">
              {Array.from({ length: 8 }, (_, i) => blk * 8 + i).map((s) => (
                <span
                  key={s}
                  className="rounded-[2px] border border-[var(--hw-line)] px-1 py-0.5 text-center"
                >
                  s{s}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-[3px] border border-[var(--hw-line)] px-3 py-2 text-[11.5px] text-[var(--hw-muted)]">
        path: Disk (sectors {selectedBlock * 8}–{selectedBlock * 8 + 7}) →{" "}
        {oDirect ? "DBMS Buffer Pool (direct I/O)" : "OS Page Cache → DBMS Buffer Pool"}
      </div>
    </div>
  );
}

function PagesTab() {
  const [tuples, setTuples] = useState(["(1, sam, 22)", "(2, bob, 34)"]);
  const pdLower = 24 + tuples.length * 4;
  const pdUpper = 8192 - tuples.length * 64;

  const insertTuple = () => {
    if (tuples.length >= 6) return;
    playSfx("press");
    const id = tuples.length + 1;
    setTuples((prev) => [...prev, `(${id}, user_${id}, ${25 + id * 4})`]);
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--hw-muted)]">
          8KB Postgres slotted page: pd_lower={pdLower} · pd_upper={pdUpper}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={insertTuple}
            className="cursor-pointer rounded-[3px] border border-[var(--hw-accent)] px-2 py-0.5 text-[11px] text-[var(--hw-accent)]"
          >
            + insert tuple
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx("tick");
              setTuples(["(1, sam, 22)", "(2, bob, 34)"]);
            }}
            className="cursor-pointer rounded-[3px] border border-[var(--hw-line)] px-2 py-0.5 text-[11px] text-[var(--hw-muted)]"
          >
            reset
          </button>
        </div>
      </div>

      <div className="space-y-1.5 rounded-[3px] border border-[var(--hw-line)] p-2.5">
        <div className="flex justify-between rounded-[2px] border border-[var(--hw-line)] px-2 py-1 text-[11px]">
          <span className="text-[var(--hw-ink)]">Page Header (24B)</span>
          <span className="text-[var(--hw-accent)]">pd_lsn · pd_lower · pd_upper</span>
        </div>
        <div className="flex flex-wrap gap-1 rounded-[2px] border border-[var(--hw-line)] px-2 py-1 text-[11px]">
          <span className="text-[var(--hw-muted)]">ItemIdData →</span>
          {tuples.map((_, i) => (
            <span
              key={i}
              className="rounded-[2px] px-1.5 text-[10px]"
              style={{ backgroundColor: "var(--hw-tag-bg)", color: "var(--hw-tag-ink)" }}
            >
              ptr[{i}]
            </span>
          ))}
        </div>
        <div className="rounded-[2px] border border-dashed border-[var(--hw-line)] py-2 text-center text-[11px] text-[var(--hw-subtle)]">
          Free Space ({pdUpper - pdLower} bytes)
        </div>
        <div className="flex flex-wrap justify-end gap-1 rounded-[2px] border border-[var(--hw-line)] px-2 py-1 text-[11px]">
          {tuples.map((t, i) => (
            <span key={i} className="rounded-[2px] border border-[var(--hw-line)] px-1.5 text-[10px] text-[var(--hw-ink)]">
              ← {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

type Frame = { frame: number; pageId: number; pin: number; dirty: boolean; age: number };

function BufferPoolTab() {
  const [tick, setTick] = useState(4);
  const [frames, setFrames] = useState<Frame[]>([
    { frame: 0, pageId: 12, pin: 1, dirty: false, age: 1 },
    { frame: 1, pageId: 18, pin: 0, dirty: true, age: 2 },
    { frame: 2, pageId: 24, pin: 0, dirty: false, age: 3 },
  ]);
  const [log, setLog] = useState("pin_count > 0 protects frame 0 from LRU eviction.");

  const requestPage = (pid: number) => {
    playSfx("press");
    const nextTick = tick + 1;
    setTick(nextTick);
    const hit = frames.find((f) => f.pageId === pid);
    if (hit) {
      setFrames((prev) =>
        prev.map((f) => (f.pageId === pid ? { ...f, pin: f.pin + 1, age: nextTick } : f))
      );
      setLog(`cache HIT: page ${pid} in frame ${hit.frame} (pin_count=${hit.pin + 1})`);
      return;
    }
    const candidates = frames.filter((f) => f.pin === 0).sort((a, b) => a.age - b.age);
    if (candidates.length === 0) {
      setLog(`all frames pinned! cannot evict to load page ${pid}`);
      return;
    }
    const victim = candidates[0];
    setFrames((prev) =>
      prev.map((f) =>
        f.frame === victim.frame ? { frame: f.frame, pageId: pid, pin: 1, dirty: false, age: nextTick } : f
      )
    );
    setLog(
      `cache MISS: evicted frame ${victim.frame} (page ${victim.pageId}${victim.dirty ? ", flushed dirty page to disk" : ""}) -> loaded page ${pid}`
    );
  };

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {[12, 18, 31, 42].map((pid) => (
          <button
            key={pid}
            type="button"
            onClick={() => requestPage(pid)}
            className="cursor-pointer rounded-[3px] border border-[var(--hw-line)] px-2 py-0.5 text-[11px] text-[var(--hw-ink)] hover:border-[var(--hw-accent)]"
          >
            fetch page {pid}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {frames.map((f) => (
          <div key={f.frame} className="rounded-[3px] border border-[var(--hw-line)] p-2">
            <div className="flex justify-between font-medium text-[var(--hw-ink)]">
              <span>frame {f.frame}</span>
              <span className="text-[var(--hw-accent)]">p{f.pageId}</span>
            </div>
            <div className="mt-1 text-[10.5px] text-[var(--hw-muted)]">
              pin={f.pin} · dirty={f.dirty ? "1" : "0"}
            </div>
            <div className="mt-1.5 flex gap-1.5 text-[10px]">
              <button
                type="button"
                onClick={() => {
                  playSfx("tick");
                  setFrames((prev) =>
                    prev.map((x) => (x.frame === f.frame ? { ...x, pin: Math.max(0, x.pin - 1) } : x))
                  );
                }}
                className="cursor-pointer underline text-[var(--hw-link)]"
              >
                unpin
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx("tick");
                  setFrames((prev) =>
                    prev.map((x) => (x.frame === f.frame ? { ...x, dirty: true } : x))
                  );
                }}
                className="cursor-pointer underline text-[var(--hw-link)]"
              >
                modify
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-[11.5px] text-[var(--hw-accent)]">{log}</div>
    </div>
  );
}

function BTreeTab() {
  const [threshold, setThreshold] = useState(30);
  const leaves = [
    [15, 22, 28],
    [31, 34, 39],
    [42, 48, 55],
  ];

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[var(--hw-muted)]">
          SELECT name, email FROM users WHERE age &gt; {threshold};
        </span>
        <div className="flex gap-1.5">
          {[20, 30, 40].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                playSfx("tick");
                setThreshold(val);
              }}
              className="cursor-pointer rounded-[3px] border px-2 py-0.5 text-[11px]"
              style={{
                borderColor: threshold === val ? "var(--hw-accent)" : "var(--hw-line)",
                color: threshold === val ? "var(--hw-accent)" : "var(--hw-muted)",
              }}
            >
              age &gt; {val}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2 rounded-[3px] border border-[var(--hw-line)] p-2.5 text-center">
        <div className="inline-block rounded-[3px] border border-[var(--hw-accent)] px-3 py-1 text-[11px] text-[var(--hw-ink)]">
          root: [ 30 | 40 ] (keys + child ptrs only)
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          {leaves.map((vals, idx) => {
            const matched = vals.some((v) => v > threshold);
            return (
              <div
                key={idx}
                className="rounded-[3px] border p-2 text-[11px]"
                style={{
                  borderColor: matched ? "var(--hw-accent)" : "var(--hw-line)",
                  backgroundColor: matched ? "var(--hw-tag-bg)" : "transparent",
                }}
              >
                <div className="text-[10px] text-[var(--hw-subtle)]">
                  leaf {idx} {idx < 2 ? "⇄" : ""}
                </div>
                <div className="mt-1 flex justify-center gap-1">
                  {vals.map((v) => (
                    <span
                      key={v}
                      style={{
                        color: v > threshold ? "var(--hw-accent)" : "var(--hw-subtle)",
                        fontWeight: v > threshold ? 600 : 400,
                      }}
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function VisualDemos({ demo }: { demo?: string }) {
  const [tab, setTab] = useState<Tab>("blocks");
  if (demo !== "db-hierarchy") return null;

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "blocks", label: "1. blocks" },
    { id: "pages", label: "2. slotted page" },
    { id: "buffer", label: "3. buffer pool" },
    { id: "btree", label: "4. b+ tree" },
  ];

  return (
    <div className="my-6 rounded-[4px] border border-[var(--hw-line)] bg-[var(--hw-bg-elev)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hw-line)] pb-2.5">
        <span className="text-xs font-medium text-[var(--hw-ink)]">
          interactive: database memory hierarchy
        </span>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                playSfx("tick");
                setTab(t.id);
              }}
              className="cursor-pointer rounded-[3px] border px-2 py-0.5 text-[11px]"
              style={{
                borderColor: tab === t.id ? "var(--hw-accent)" : "var(--hw-line)",
                backgroundColor: tab === t.id ? "var(--hw-tag-bg)" : "transparent",
                color: tab === t.id ? "var(--hw-accent)" : "var(--hw-muted)",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "blocks" && <BlocksTab />}
      {tab === "pages" && <PagesTab />}
      {tab === "buffer" && <BufferPoolTab />}
      {tab === "btree" && <BTreeTab />}
    </div>
  );
}
