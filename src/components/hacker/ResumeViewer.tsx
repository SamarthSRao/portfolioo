"use client";

import { playSfx } from "@/lib/sound";

export default function ResumeViewer() {
  return (
    <div>
      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-base font-medium tracking-tight text-[var(--hw-ink)]">
          resume
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx("tick")}
            className="hw-link-quiet"
          >
            open pdf ↗
          </a>
          <a
            href="/resume.pdf"
            download="Samarth_S_Rao_Resume.pdf"
            onClick={() => playSfx("press")}
            className="hw-link"
          >
            download pdf ↓
          </a>
        </div>
      </div>

      {/* Actual PDF Viewer */}
      <div className="overflow-hidden rounded-[4px] border border-[var(--hw-line)] bg-[var(--hw-bg-alt)]">
        <object
          data="/resume.pdf#view=FitH"
          type="application/pdf"
          className="h-[82vh] min-h-[680px] w-full"
          aria-label="Samarth S Rao Resume PDF"
        >
          <iframe
            src="/resume.pdf#view=FitH"
            title="Samarth S Rao Resume PDF"
            className="h-[82vh] min-h-[680px] w-full border-0"
          />
        </object>
      </div>
    </div>
  );
}
