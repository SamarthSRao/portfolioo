"use client";

import { useState } from "react";
import { VIDEO_RESUME } from "@/config/site";
import { playSfx } from "@/lib/sound";

export default function VideoResume() {
  const [open, setOpen] = useState(false);

  if (VIDEO_RESUME.src) {
    return (
      <div className="mt-6 overflow-hidden rounded-[4px] border border-[var(--hw-rule)] bg-black">
        <video
          src={VIDEO_RESUME.src}
          poster={VIDEO_RESUME.poster || undefined}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => {
          playSfx("toggle");
          setOpen((prev) => !prev);
        }}
        className="hw-link inline-flex items-center gap-2 text-[13px] cursor-pointer"
      >
        <span className="text-[11px] text-[var(--hw-accent)]" aria-hidden="true">
          {open ? "▼" : "▶"}
        </span>
        <span>watch video resume</span>
        <span className="text-[11px] text-[var(--hw-subtle)]">(coming soon)</span>
      </button>

      {open && (
        <div className="mt-3 flex aspect-video w-full flex-col items-center justify-center rounded-[4px] border border-dashed border-[var(--hw-rule)] bg-[var(--hw-bg-alt)] px-4 text-center">
          <p className="text-[13px] font-medium text-[var(--hw-ink)]">
            {VIDEO_RESUME.title}
          </p>
          <p className="mt-1 text-[11.5px] text-[var(--hw-subtle)]">
            {VIDEO_RESUME.subtitle}
          </p>
        </div>
      )}
    </div>
  );
}

