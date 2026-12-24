"use client";

import { useState } from "react";
import { EVENTS, RECURRING_EVENT, type GardenEvent } from "@/config/garden";

type Filter = "all" | "upcoming" | "past";

export default function EventsClient() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = EVENTS.filter((ev) => {
    if (filter === "all") return true;
    return ev.status === filter;
  }).sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const upcoming = visible.filter((e) => e.status === "upcoming");
  const past = visible.filter((e) => e.status === "past");

  const renderList = (items: GardenEvent[]) => (
    <ul className="space-y-2.5 pl-0 list-none">
      {items.map((ev) => (
        <li key={ev.id} id={ev.id} className="leading-snug">
          <span className="mr-2">-</span>
          <span>[{ev.date}]</span>{" "}
          <a
            href={ev.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hw-link"
          >
            {ev.title}
          </a>
          {ev.note && (
            <span className="block pl-4 text-[13.5px] text-[var(--hw-muted)]">
              {ev.location} — {ev.note}
            </span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h1 className="hw-pixel-heading mb-4">Events</h1>

      <p className="mb-4">
        {RECURRING_EVENT.prefix}{" "}
        <a
          href={RECURRING_EVENT.url}
          target="_blank"
          rel="noopener noreferrer"
          className="hw-link"
        >
          {RECURRING_EVENT.label}
        </a>{" "}
        {RECURRING_EVENT.note}
      </p>

      <div className="mb-6 flex items-center gap-3 text-[14px]">
        {(["all", "upcoming", "past"] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className="cursor-pointer px-1"
            style={{
              backgroundColor: filter === f ? "var(--hw-link-hover-bg)" : "transparent",
              color: filter === f ? "var(--hw-link-hover-ink)" : "var(--hw-link)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {upcoming.length > 0 && (
          <section>
            <h2 className="mb-2 font-bold">Upcoming</h2>
            {renderList(upcoming)}
          </section>
        )}

        {past.length > 0 && (
          <section>
            <h2 className="mb-2 font-bold">Past</h2>
            {renderList(past)}
          </section>
        )}
      </div>
    </div>
  );
}
