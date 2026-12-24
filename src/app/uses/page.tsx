import type { Metadata } from "next";
import HackerShell from "@/components/hacker/HackerShell";
import { USES_GROUPS } from "@/config/garden";

export const metadata: Metadata = {
  title: "Uses",
  description: "Languages, databases, and tools Samarth uses to build backend systems.",
};

export default function UsesPage() {
  return (
    <HackerShell parent={{ href: "/", label: "Home" }}>
      <h1 className="hw-pixel-heading mb-4 text-[34px] leading-none sm:text-[42px]">
        Uses
      </h1>

      <p className="mb-7 text-[14.5px] text-[var(--hw-muted)]">
        Core stack and tools I reach for when building backend services, data
        pipelines, and storage experiments.
      </p>

      <div className="space-y-8">
        {USES_GROUPS.map((group) => (
          <section key={group.heading}>
            <h2 className="mb-3 text-[17px] font-bold underline underline-offset-4 decoration-[var(--hw-accent-bright)]">
              {group.heading}
            </h2>
            <ul className="space-y-2.5 pl-4 list-disc text-[14.5px]">
              {group.items.map((item) => (
                <li key={item.name}>
                  <strong className="font-bold">{item.name}</strong> —{" "}
                  <span className="text-[var(--hw-muted)]">{item.note}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </HackerShell>
  );
}

