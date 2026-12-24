"use client";

import HackerShell from "@/components/hacker/HackerShell";
import ResumeViewer from "@/components/hacker/ResumeViewer";

export default function ResumePage() {
  return (
    <HackerShell parent={{ href: "/", label: "home" }} updated="2026">
      <ResumeViewer />
    </HackerShell>
  );
}
