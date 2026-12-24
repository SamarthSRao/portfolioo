"use client";

import { useEffect, useState } from "react";

type SpotifyPayload = {
  isPlaying?: boolean;
  title?: string;
  artist?: string;
  songUrl?: string;
};

export default function NowPlayingBar() {
  const [track, setTrack] = useState<SpotifyPayload | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch("/api/spotify");
        if (!res.ok) return;
        const data = (await res.json()) as SpotifyPayload;
        if (active && data?.isPlaying && data?.title) {
          setTrack(data);
        } else if (active) {
          setTrack(null);
        }
      } catch {
        // Silent — hide bar cleanly when unavailable
      }
    };
    load();
    const id = setInterval(load, 45_000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, []);

  if (!track?.isPlaying || !track.title) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3">
      <a
        href={track.songUrl || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex max-w-full min-w-0 items-center gap-2 px-2.5 py-1 text-[13px] no-underline transition-colors"
        style={{
          backgroundColor: "var(--hw-bar-bg)",
          color: "var(--hw-bar-ink)",
          boxShadow: "3px 3px 0 var(--hw-shadow)",
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M4 12h4v2H4zm-2 2h2v4H2zm2 4h4v2H4zM8 6h2v12H8zm10 0h2v12h-2zm-6 8h2v4h-2zm2-2h4v2h-4zm0 6h4v2h-4zM10 4h8v2h-8z" />
        </svg>
        <span className="truncate">
          <span className="hidden sm:inline">Listening to </span>
          <strong>{track.title}</strong>
          {track.artist ? ` by ${track.artist}` : ""}
        </span>
      </a>
    </div>
  );
}

