"use client";

import { useMemo, useState } from "react";
import { playSfx } from "@/lib/sound";

function crc32Hex(input: string): string {
  let crc = 0xffffffff;
  for (let i = 0; i < input.length; i++) {
    crc ^= input.charCodeAt(i);
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, "0");
}

function shortHashHex(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return (
    (h1 >>> 0).toString(16).padStart(8, "0") +
    (h2 >>> 0).toString(16).padStart(8, "0")
  );
}

type WalEntry = {
  lsn: number;
  op: "SET" | "DEL";
  key: string;
  val: string;
  crc: string;
  corrupted: boolean;
};

function WalKvDemo() {
  const [entries, setEntries] = useState<WalEntry[]>([
    {
      lsn: 1,
      op: "SET",
      key: "user:1",
      val: "samarth",
      crc: crc32Hex("SET:user:1:samarth"),
      corrupted: false,
    },
    {
      lsn: 2,
      op: "SET",
      key: "role:1",
      val: "backend",
      crc: crc32Hex("SET:role:1:backend"),
      corrupted: false,
    },
  ]);
  const [op, setOp] = useState<"SET" | "DEL">("SET");
  const [keyInput, setKeyInput] = useState("port");
  const [valInput, setValInput] = useState("5432");

  const appendEntry = () => {
    const k = keyInput.trim();
    if (!k) return;
    const v = op === "DEL" ? "" : valInput.trim();
    const payload = `${op}:${k}:${v}`;
    playSfx("press");
    setEntries((prev) => [
      ...prev,
      {
        lsn: prev.length + 1,
        op,
        key: k,
        val: v,
        crc: crc32Hex(payload),
        corrupted: false,
      },
    ]);
  };

  const toggleCorrupt = (lsn: number) => {
    playSfx("tick");
    setEntries((prev) =>
      prev.map((e) => (e.lsn === lsn ? { ...e, corrupted: !e.corrupted } : e))
    );
  };

  const replayedState = useMemo(() => {
    const map: Record<string, string> = {};
    let stoppedAt: number | null = null;
    for (const e of entries) {
      const expected = crc32Hex(`${e.op}:${e.key}:${e.val}`);
      const actual = e.corrupted ? "deadbeef" : e.crc;
      if (actual !== expected) {
        stoppedAt = e.lsn;
        break;
      }
      if (e.op === "SET") map[e.key] = e.val;
      else delete map[e.key];
    }
    return { map, stoppedAt };
  }, [entries]);

  return (
    <div className="my-6 rounded-[4px] border border-[var(--hw-rule)] bg-[var(--hw-bg-elev)] p-4 text-[12.5px]">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--hw-rule)] pb-2">
        <span className="font-semibold text-[var(--hw-ink)]">
          interactive: wal frame + crc32 replay
        </span>
        <span className="text-[11px] text-[var(--hw-accent)]">
          fsync on append
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <select
          value={op}
          onChange={(e) => {
            playSfx("tick");
            setOp(e.target.value as "SET" | "DEL");
          }}
          className="rounded-[3px] border border-[var(--hw-rule)] bg-white px-2 py-1 text-[12px]"
        >
          <option value="SET">SET</option>
          <option value="DEL">DEL</option>
        </select>
        <input
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          placeholder="key"
          className="w-24 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2 py-1 text-[12px]"
        />
        {op === "SET" && (
          <input
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            placeholder="value"
            className="w-28 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2 py-1 text-[12px]"
          />
        )}
        <button
          type="button"
          onClick={appendEntry}
          className="cursor-pointer rounded-[3px] border border-[var(--hw-accent)] bg-[var(--hw-accent)] px-2.5 py-1 text-[12px] text-white"
        >
          append + fsync
        </button>
      </div>

      <div className="mb-3 space-y-1.5">
        {entries.map((e) => {
          const stopped = replayedState.stoppedAt !== null && e.lsn >= replayedState.stoppedAt;
          return (
            <div
              key={e.lsn}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border px-2.5 py-1.5"
              style={{
                borderColor: e.corrupted ? "#b91c1c" : "var(--hw-rule)",
                backgroundColor: e.corrupted ? "#fef2f2" : "#ffffff",
                opacity: stopped && !e.corrupted ? 0.55 : 1,
              }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[var(--hw-subtle)]">lsn={e.lsn}</span>
                <span className="font-semibold text-[var(--hw-accent)]">
                  [{e.op}]
                </span>
                <span>
                  {e.key}
                  {e.op === "SET" ? `=${e.val}` : ""}
                </span>
                <span className="text-[11px] text-[var(--hw-muted)]">
                  crc32=0x{e.corrupted ? "deadbeef" : e.crc}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleCorrupt(e.lsn)}
                className="cursor-pointer text-[11px] underline decoration-[var(--hw-rule)]"
                style={{ color: e.corrupted ? "#b91c1c" : "var(--hw-muted)" }}
              >
                {e.corrupted ? "repair bit" : "flip bit"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="border-t border-[var(--hw-rule)] pt-2.5 text-[12px]">
        <div className="mb-1 text-[var(--hw-muted)]">
          replayed kv state{" "}
          {replayedState.stoppedAt !== null && (
            <span className="text-[#b91c1c]">
              (halted at lsn={replayedState.stoppedAt}: crc32 mismatch)
            </span>
          )}
        </div>
        <div className="font-mono text-[var(--hw-ink)]">
          {JSON.stringify(replayedState.map)}
        </div>
      </div>
    </div>
  );
}

function ReactorDbDemo() {
  const [blobs, setBlobs] = useState<Array<{ hash: string; body: string }>>([
    { hash: shortHashHex("blob:hello reactorDb"), body: "hello reactorDb" },
  ]);
  const [draft, setDraft] = useState("hello reactorDb");
  const [status, setStatus] = useState("deduplicated: hash already exists");

  const writeBlob = () => {
    const body = draft.trim();
    if (!body) return;
    playSfx("press");
    const hash = shortHashHex(`blob:${body}`);
    const exists = blobs.some((b) => b.hash === hash);
    if (exists) {
      setStatus(`deduplicated: ${hash} already on disk`);
    } else {
      setBlobs((prev) => [...prev, { hash, body }]);
      setStatus(`wrote .reactordb/objects/${hash.slice(0, 2)}/${hash.slice(2)}`);
    }
  };

  return (
    <div className="my-6 rounded-[4px] border border-[var(--hw-rule)] bg-[var(--hw-bg-elev)] p-4 text-[12.5px]">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--hw-rule)] pb-2">
        <span className="font-semibold text-[var(--hw-ink)]">
          interactive: content-addressed blob store
        </span>
        <span className="text-[11px] text-[var(--hw-accent)]">
          {blobs.length} unique object{blobs.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="blob payload"
          className="min-w-[200px] flex-1 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2.5 py-1 text-[12px]"
        />
        <button
          type="button"
          onClick={writeBlob}
          className="cursor-pointer rounded-[3px] border border-[var(--hw-accent)] bg-[var(--hw-accent)] px-2.5 py-1 text-[12px] text-white"
        >
          hash & store
        </button>
      </div>

      <p className="mb-3 text-[11.5px] text-[var(--hw-accent)]">{status}</p>

      <div className="space-y-1.5">
        {blobs.map((b) => (
          <div
            key={b.hash}
            className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2.5 py-1.5"
          >
            <span className="font-semibold text-[var(--hw-accent)]">
              objects/{b.hash.slice(0, 2)}/{b.hash.slice(2)}
            </span>
            <span className="text-[var(--hw-muted)]">&ldquo;{b.body}&rdquo;</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SBloomDemo() {
  const M = 24;
  const [inserted, setInserted] = useState<string[]>(["wal-kv", "reactordb"]);
  const [input, setInput] = useState("sbloom");
  const [probe, setProbe] = useState("tcp_next");

  const indicesFor = (key: string): number[] => {
    const h1 = parseInt(shortHashHex(`k1:${key}`).slice(0, 8), 16) % M;
    const h2 = parseInt(shortHashHex(`k2:${key}`).slice(0, 8), 16) % M;
    const h3 = parseInt(shortHashHex(`k3:${key}`).slice(0, 8), 16) % M;
    return [h1, h2, h3];
  };

  const bits = useMemo(() => {
    const arr = new Array<boolean>(M).fill(false);
    for (const item of inserted) {
      for (const idx of indicesFor(item)) arr[idx] = true;
    }
    return arr;
  }, [inserted]);

  const probeIndices = useMemo(
    () => (probe.trim() ? indicesFor(probe.trim()) : []),
    [probe]
  );
  const maybePresent =
    probeIndices.length > 0 && probeIndices.every((idx) => bits[idx]);

  const addKey = () => {
    const k = input.trim();
    if (!k) return;
    playSfx("press");
    if (!inserted.includes(k)) setInserted((prev) => [...prev, k]);
    setInput("");
  };

  return (
    <div className="my-6 rounded-[4px] border border-[var(--hw-rule)] bg-[var(--hw-bg-elev)] p-4 text-[12.5px]">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--hw-rule)] pb-2">
        <span className="font-semibold text-[var(--hw-ink)]">
          interactive: m={M} bit array · k=3 hashes
        </span>
        <span className="text-[11px] text-[var(--hw-muted)]">
          set={inserted.join(", ")}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="insert key"
          className="w-32 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2 py-1 text-[12px]"
        />
        <button
          type="button"
          onClick={addKey}
          className="cursor-pointer rounded-[3px] border border-[var(--hw-accent)] bg-[var(--hw-accent)] px-2.5 py-1 text-[12px] text-white"
        >
          insert
        </button>
        <input
          value={probe}
          onChange={(e) => setProbe(e.target.value)}
          placeholder="query key"
          className="ml-auto w-32 rounded-[3px] border border-[var(--hw-rule)] bg-white px-2 py-1 text-[12px]"
        />
      </div>

      <div className="mb-3 grid grid-cols-12 gap-1">
        {bits.map((on, idx) => {
          const hit = probeIndices.includes(idx);
          return (
            <div
              key={idx}
              className="flex flex-col items-center rounded-[2px] border py-1 text-[10px]"
              style={{
                borderColor: hit ? "#111111" : "var(--hw-rule)",
                backgroundColor: on ? "var(--hw-accent)" : "#ffffff",
                color: on ? "#ffffff" : "var(--hw-subtle)",
              }}
            >
              <span>{on ? "1" : "0"}</span>
              <span className="text-[9px] opacity-80">{idx}</span>
            </div>
          );
        })}
      </div>

      <div className="text-[12px]">
        query <code className="text-[var(--hw-ink)]">{probe || "..."}</code> →
        bits [{probeIndices.join(", ")}] →{" "}
        <span
          className="font-semibold"
          style={{ color: maybePresent ? "var(--hw-accent)" : "#b91c1c" }}
        >
          {maybePresent ? "maybe present (all 1s)" : "definitely absent"}
        </span>
      </div>
    </div>
  );
}

const PGWIRE_STEPS = [
  { label: "SSL_NEGOTIATE", packet: "client → :5433 [SSLRequest] · proxy → 'N'", desc: "proxy declines TLS and waits for StartupMessage" },
  { label: "BACKEND_AUTH", packet: "proxy → :5432 [StartupMessage + MD5]", desc: "backend socket #3 authenticates once using PGPASSWORD" },
  { label: "REPLAY_HANDSHAKE", packet: "proxy → client [AuthOk + ParamStatus + ReadyForQuery('I')]", desc: "client receives cached startup metadata without re-authing pg" },
  { label: "BEGIN_TX", packet: "client → backend #3 [Query: BEGIN] → ReadyForQuery('T')", desc: "status 'T' (in transaction): backend #3 stays pinned to client" },
  { label: "COMMIT_RETURN", packet: "client → backend #3 [Query: COMMIT] → ReadyForQuery('I')", desc: "status 'I' (idle): backend #3 returns to the 10-conn pool" },
];

function TcpNextDemo() {
  const [step, setStep] = useState(0);
  const current = PGWIRE_STEPS[step];

  return (
    <div className="my-6 rounded-[4px] border border-[var(--hw-rule)] bg-[var(--hw-bg-elev)] p-4 text-[12.5px]">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--hw-rule)] pb-2">
        <span className="font-semibold text-[var(--hw-ink)]">
          interactive: pgwire transaction pooling (:5433 → :5432)
        </span>
        <span className="font-semibold text-[var(--hw-accent)]">
          {current.label}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {PGWIRE_STEPS.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => {
              playSfx("tick");
              setStep(idx);
            }}
            className="cursor-pointer rounded-[3px] border px-2 py-0.5 text-[11px]"
            style={{
              borderColor: idx === step ? "var(--hw-accent)" : "var(--hw-rule)",
              backgroundColor: idx === step ? "var(--hw-accent)" : "#ffffff",
              color: idx === step ? "#ffffff" : "var(--hw-muted)",
            }}
          >
            {idx + 1}. {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-[3px] border border-[var(--hw-rule)] bg-white p-2.5">
        <div className="font-semibold text-[var(--hw-ink)]">{current.packet}</div>
        <div className="mt-1 text-[11.5px] text-[var(--hw-muted)]">{current.desc}</div>
      </div>
    </div>
  );
}

export default function VisualDemos({ demo }: { demo?: string }) {
  if (!demo) return null;
  switch (demo) {
    case "wal-kv":
      return <WalKvDemo />;
    case "reactordb":
      return <ReactorDbDemo />;
    case "sbloom":
      return <SBloomDemo />;
    case "tcp-next":
      return <TcpNextDemo />;
    default:
      return null;
  }
}
