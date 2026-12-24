import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import TerminalClient from "@/components/hacker/TerminalClient";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Interactive C64-style terminal prompt for exploring the site.",
};

export default function TerminalPage() {
  return (
    <HackerShell parent={{ href: "/", label: "Home" }}>
      <TerminalClient />
    </HackerShell>
  );
}

